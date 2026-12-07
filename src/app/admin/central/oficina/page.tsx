import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Bell, Check, Lightbulb, MessageSquare } from "lucide-react";
import { revalidatePath } from "next/cache";
import { Container } from "@/components/ui/container";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const path = "/admin/central/oficina";
const format = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const labels: Record<string, string> = { idea: "Idea de vídeo", avance: "Avance", decision: "Para decidir" };

async function markRead(form: FormData) {
  "use server";
  if (!(await currentAdmin())) redirect("/admin/login");
  const id = form.get("id");
  if (typeof id !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return;
  const supa = db();
  if (!supa) redirect(path + "?error=1");
  const updated = await supa.from("central_updates").update({ read_at: new Date().toISOString() }).eq("id", id).is("read_at", null);
  if (updated.error) redirect(path + "?error=1");
  revalidatePath(path);
}

export default async function OficinaPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!(await currentAdmin())) redirect("/admin/login");
  const { error } = await searchParams;
  const supa = db();
  const result = await supa?.from("central_updates").select("id, category, title, body, created_at, read_at").order("created_at", { ascending: false }).limit(50);
  const items = (result?.data ?? []).sort((a, b) => Number(Boolean(a.read_at)) - Number(Boolean(b.read_at)));

  return (
    <Container className="space-y-6">
      <header className="rounded-2xl bg-midnight px-5 py-7 text-paper sm:px-9 sm:py-10">
        <Link href="/admin/central" className="inline-flex items-center gap-2 text-sm text-paper/80 hover:text-white"><ArrowLeft className="size-4" aria-hidden="true" /> Central ACM</Link>
        <h1 className="t-display mt-4">Oficina de contenido</h1>
        <p className="mt-2 text-paper/80">Ideas de vídeos, avances y decisiones que Martín te deja aquí.</p>
      </header>
      {error && <p role="status" className="rounded-lg border border-line-dark bg-mist p-4 text-sm">No se pudo marcar la nota como leída. Inténtalo otra vez.</p>}
      {!result || result.error ? <p role="status">No se pudo consultar la oficina.</p> : items.length ? (
        <ul className="space-y-4">{items.map((item) => {
          const Icon = item.category === "idea" ? Lightbulb : item.category === "decision" ? MessageSquare : Bell;
          return <li key={item.id} className={`rounded-xl border bg-white p-4 sm:p-6 ${item.read_at ? "border-line-dark" : "border-racing/45"}`}>
            <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate">
              <Icon className="size-4 text-racing" aria-hidden="true" /> {labels[item.category] ?? "Nota"} · {format.format(new Date(item.created_at))}{item.read_at ? " · Leído" : " · Sin leer"}
            </p>
            <h2 className="mt-2 text-xl font-bold">{item.title}</h2>
            <p className="mt-3 whitespace-pre-wrap break-words">{item.body}</p>
            {!item.read_at && <form action={markRead} className="mt-4"><input type="hidden" name="id" value={item.id} /><button className="inline-flex items-center gap-2 rounded-md border border-line-dark px-3 py-2 text-sm font-semibold hover:bg-mist"><Check className="size-4" aria-hidden="true" /> Marcar como leído</button></form>}
          </li>;
        })}</ul>
      ) : <p>Aún no hay notas en la oficina.</p>}
      <p className="text-sm text-slate">Marcar una nota como leída no aprueba ninguna acción. Las decisiones que requieran tu permiso se confirman por el chat.</p>
    </Container>
  );
}
