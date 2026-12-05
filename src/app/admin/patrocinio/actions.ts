"use server";

import { revalidatePath } from "next/cache";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { newReference, TERMS_VERSION } from "@/domain/sponsorship";
import { SEASON } from "@/integrations/sponsorship";

/** Acciones del panel de patrocinio. Todas comprueban que quien llama es administrador. */
async function guard() {
  if (!(await currentAdmin())) throw new Error("No autorizado");
  const supa = db();
  if (!supa) throw new Error("Supabase no configurado");
  return supa;
}
const euros = (v: FormDataEntryValue | null) => {
  const n = Number(String(v ?? "").replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) && String(v ?? "").trim() !== "" ? Math.round(n * 100) : null;
};
const done = () => {
  revalidatePath("/admin/patrocinio");
  revalidatePath("/patrocinio");
  revalidatePath("/en/sponsorship");
};

export async function saveSeason(f: FormData) {
  const supa = await guard();
  await supa.from("sp_seasons").update({ target_cents: euros(f.get("target")), target_published: f.get("published") === "on" }).eq("id", SEASON);
  done();
}

export async function savePackage(f: FormData) {
  const supa = await guard();
  const id = String(f.get("id"));
  const slots = String(f.get("slots") ?? "").trim();
  await supa
    .from("sp_packages")
    .update({
      price_cents: euros(f.get("price")),
      active: f.get("active") === "on",
      direct_checkout: f.get("direct") === "on",
      slots_total: slots ? Math.max(0, Number(slots)) : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  done();
}

export async function setInvoice(f: FormData) {
  const supa = await guard();
  const number = String(f.get("number") ?? "").trim();
  await supa.from("sp_contributions").update({ invoice_status: number ? "issued" : "pending", invoice_number: number || null, updated_at: new Date().toISOString() }).eq("id", String(f.get("id")));
  done();
}

export async function setPerks(f: FormData) {
  const supa = await guard();
  await supa.from("sp_contributions").update({ perks_status: String(f.get("perks")), updated_at: new Date().toISOString() }).eq("id", String(f.get("id")));
  done();
}

export async function hideFromWall(f: FormData) {
  const supa = await guard();
  await supa.from("sp_contributions").update({ publish_consent_at: null, display: "anonymous", updated_at: new Date().toISOString() }).eq("id", String(f.get("id")));
  done();
}

/** Patrocinio cobrado fuera de Stripe (transferencia, efectivo) o en especie. */
export async function addManual(f: FormData) {
  const supa = await guard();
  const name = String(f.get("name") ?? "").trim();
  const amount = euros(f.get("amount")) ?? 0;
  if (!name) return;
  const publish = f.get("publish") === "on";
  const now = new Date().toISOString();
  await supa.from("sp_contributions").insert({
    reference: newReference(),
    season_id: SEASON,
    package_id: String(f.get("package") || "") || null,
    kind: f.get("kind") === "in_kind" ? "in_kind" : "money",
    status: "paid",
    mode: "manual",
    amount_cents: amount,
    party: f.get("party") === "company" ? "company" : "person",
    name,
    email: String(f.get("email") ?? "").trim() || "sin-correo@acmmotorsport.com",
    company: String(f.get("company") ?? "").trim() || null,
    display: publish ? (f.get("party") === "company" ? "company" : "name") : "anonymous",
    public_name: String(f.get("publicName") ?? "").trim() || null,
    publish_consent_at: publish ? now : null,
    terms_accepted_at: now,
    terms_version: `${TERMS_VERSION}-manual`,
    paid_at: now,
    invoice_status: "pending",
    notes: String(f.get("notes") ?? "").trim() || null,
  });
  done();
}

export async function setRequestStatus(f: FormData) {
  const supa = await guard();
  await supa.from("sp_requests").update({ status: String(f.get("status")), updated_at: new Date().toISOString() }).eq("id", String(f.get("id")));
  done();
}

export async function addMetric(f: FormData) {
  const supa = await guard();
  const value = Number(String(f.get("value") ?? "").replace(/\D/g, ""));
  const date = String(f.get("date") ?? "");
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  await supa.from("sp_metrics").upsert({ platform: String(f.get("platform")), metric: String(f.get("metric")), value, measured_on: date, source: "manual" }, { onConflict: "platform,metric,measured_on" });
  done();
}
