"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { authClient, currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { navidad2026 } from "@/emails/navidad-2026";
import { TEAM_INBOX, newsletterLink, sendBatch } from "@/lib/email";

export async function login(_: { error?: string } | undefined, form: FormData) {
  const supa = await authClient();
  if (!supa) return { error: "Supabase no está configurado." };
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const { error } = await supa.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email o contraseña incorrectos." };
  if (!(await currentAdmin())) {
    await supa.auth.signOut();
    return { error: "Esta cuenta no tiene acceso al panel." };
  }
  redirect("/admin");
}

export async function logout() {
  const supa = await authClient();
  await supa?.auth.signOut();
  redirect("/admin/login");
}

export async function toggleLeadHandled(form: FormData) {
  if (!(await currentAdmin())) throw new Error("No autorizado");
  const id = String(form.get("id"));
  const handled = form.get("handled") === "1";
  await db()?.from("leads").update({ handled_at: handled ? null : new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin");
}

/** Trae ya los productos, precios y fotos de Printful, sin esperar a que caduque la caché de 6 horas. */
export async function refreshCatalog() {
  if (!(await currentAdmin())) throw new Error("No autorizado");
  updateTag("printful");
  redirect("/admin?catalogo=ok");
}

// ───────── Correo de campaña (Navidad 2026) ─────────


/** Personas del club que confirmaron el correo y no se han dado de baja. */
export async function clubRecipients(): Promise<string[]> {
  const { data } = (await db()?.from("newsletter_subscribers").select("email").not("confirmed_at", "is", null).is("unsubscribed_at", null)) ?? { data: [] };
  return (data ?? []).map((r) => r.email as string);
}

function build(emails: string[]) {
  return emails.map((to) => {
    const unsubscribe = newsletterLink(to, "unsubscribe");
    return { to, subject: navidad2026.subject, html: navidad2026.html("club", unsubscribe), text: navidad2026.text("club", unsubscribe), unsubscribe };
  });
}

export async function sendCampaignTest() {
  if (!(await currentAdmin())) throw new Error("No autorizado");
  const r = await sendBatch(build([TEAM_INBOX]).map((m) => ({ ...m, subject: `[PRUEBA] ${m.subject}` })), `${navidad2026.id}-test-${Date.now()}`);
  redirect(`/admin?correo=${r.ok ? "prueba-ok" : "error"}#correo`);
}

export async function sendCampaignClub(form: FormData) {
  if (!(await currentAdmin())) throw new Error("No autorizado");
  if (String(form.get("confirm") ?? "").trim().toUpperCase() !== "ENVIAR") redirect("/admin?correo=sin-confirmar#correo");
  const emails = await clubRecipients();
  const r = await sendBatch(build(emails), `${navidad2026.id}-club`);
  redirect(`/admin?correo=${r.ok ? `enviado-${r.sent}` : "error"}#correo`);
}
