import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { formatPrice } from "@/lib/format";
import { getSeason, listPackages, publicSupport, SEASON } from "@/integrations/sponsorship";
import { addManual, addMetric, hideFromWall, saveSeason, savePackage, setInvoice, setPerks, setRequestStatus } from "./actions";

export const dynamic = "force-dynamic";

const crm: Record<string, string> = { new: "Nuevo contacto", contacted: "Contactado", negotiating: "Negociación", proposal_sent: "Propuesta enviada", confirmed: "Confirmado", rejected: "Rechazado", renewal_pending: "Renovación pendiente" };
const statusEs: Record<string, string> = { pending_payment: "Pendiente de pago", paid: "Pagado", payment_failed: "Pago fallido", cancelled: "Cancelado", refunded: "Reembolsado", disputed: "En disputa" };
const input = "h-9 rounded-[4px] border border-line-dark px-2";
const date = (iso: string | null) => (iso ? new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }).format(new Date(iso)) : "—");

export default async function AdminSponsorship() {
  if (!(await currentAdmin())) redirect("/admin/login");
  const supa = db();
  const [season, packages, support, contribs, requests] = await Promise.all([
    getSeason(),
    listPackages({ includeInactive: true }),
    publicSupport(),
    supa?.from("sp_contributions").select("*").eq("season_id", SEASON).order("created_at", { ascending: false }).limit(300),
    supa?.from("sp_requests").select("*").order("created_at", { ascending: false }).limit(200),
  ]);
  const rows = contribs?.data ?? [];
  const live = rows.filter((r) => r.mode !== "test");
  const sum = (st: string) => live.filter((r) => r.status === st && r.kind === "money").reduce((s, r) => s + r.amount_cents, 0);
  const tests = rows.filter((r) => r.mode === "test" && r.status === "paid").length;
  const pendingInvoices = live.filter((r) => r.status === "paid" && r.invoice_status === "pending").length;
  const pendingPerks = live.filter((r) => r.status === "paid" && r.perks_status !== "done").length;
  const inKind = live.filter((r) => r.kind === "in_kind" && r.status === "paid").reduce((s, r) => s + r.amount_cents, 0);
  const byCountry = Object.entries(live.filter((r) => r.status === "paid").reduce<Record<string, number>>((a, r) => ((a[r.country ?? "—"] = (a[r.country ?? "—"] ?? 0) + 1), a), {})).sort((a, b) => b[1] - a[1]);
  const byChannel = Object.entries(live.filter((r) => r.status === "paid").reduce<Record<string, number>>((a, r) => { const k = (r.source?.utm_source as string) ?? "directo"; a[k] = (a[k] ?? 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);

  return (
    <Container className="grid gap-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-small uppercase tracking-[0.14em] text-slate"><Link href="/admin" className="hover:underline">Panel</Link> / Patrocinio</p>
          <h1 className="t-display mt-2">Patrocinio {SEASON}</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/patrocinio" className="link-u" target="_blank">Ver la página</Link>
          <a href="/admin/patrocinio/csv" className="link-u">Exportar CSV</a>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        {[
          ["Cobrado (bruto)", formatPrice(sum("paid"))],
          ["Colaboradores", String(support.progress.supporters)],
          ["Reembolsado", formatPrice(sum("refunded"))],
          ["En especie (valorado)", formatPrice(inKind)],
          ["Facturas pendientes", String(pendingInvoices)],
          ["Contraprestaciones pendientes", String(pendingPerks)],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[8px] border border-line-dark p-4"><dt className="text-sm text-slate">{k}</dt><dd className="mt-1 text-2xl font-semibold">{v}</dd></div>
        ))}
      </dl>
      <p className="-mt-8 text-sm text-slate">Las comisiones de Stripe y el neto se ven en Stripe → Saldos. {tests > 0 ? `Hay ${tests} pagos de prueba que no cuentan en la web.` : ""}</p>

      <section className="rounded-[8px] border border-line-dark p-6">
        <h2 className="t-title">Objetivo de la temporada</h2>
        <form action={saveSeason} className="mt-4 flex flex-wrap items-end gap-4">
          <label className="text-sm">Objetivo (€)<br /><input name="target" defaultValue={season?.targetCents != null ? String(season.targetCents / 100) : ""} className={`${input} w-32`} /></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={season?.targetPublished} />Publicar el objetivo y la barra de progreso</label>
          <Button size="sm">Guardar</Button>
        </form>
        <p className="mt-2 text-sm text-slate">Mientras no lo publiques, la web solo enseña lo recaudado y el número de colaboradores.</p>
      </section>

      <section>
        <h2 className="t-title">Paquetes</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-line-dark text-left"><th className="py-2">Paquete</th><th>Precio (€)</th><th>Pago en la web</th><th>Plazas</th><th>Activo</th><th /></tr></thead>
            <tbody>
              {packages.map((p) => (
                <tr key={p.id} className="border-b border-line-dark">
                  <td className="py-2 pr-4 font-medium">{p.i18n.es?.name ?? p.id}{p.minCents ? <span className="text-slate"> · desde {formatPrice(p.minCents)}</span> : null}</td>
                  <td colSpan={5}>
                    <form action={savePackage} className="flex flex-wrap items-center gap-4 py-1">
                      <input type="hidden" name="id" value={p.id} />
                      <input name="price" defaultValue={p.priceCents != null ? String(p.priceCents / 100) : ""} placeholder="a medida" className={`${input} w-24`} />
                      <label className="flex items-center gap-1"><input type="checkbox" name="direct" defaultChecked={p.directCheckout} />directo</label>
                      <input name="slots" defaultValue={p.slotsTotal ?? ""} placeholder="sin límite" className={`${input} w-24`} />
                      <label className="flex items-center gap-1"><input type="checkbox" name="active" defaultChecked={p.active} />activo</label>
                      <Button size="sm" variant="outline">Guardar</Button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="t-title">Aportaciones</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-line-dark text-left"><th className="py-2">Fecha</th><th>Ref.</th><th>Quién</th><th>Paquete</th><th>Importe</th><th>Estado</th><th>Factura</th><th>Contraprest.</th><th>Muro</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={9} className="py-4 text-slate">Todavía no hay aportaciones.</td></tr>}
              {rows.map((r) => (
                <tr key={r.id} className={`border-b border-line-dark align-top ${r.mode === "test" ? "opacity-60" : ""}`}>
                  <td className="py-2 pr-3">{date(r.paid_at ?? r.created_at)}</td>
                  <td className="pr-3 font-mono text-xs">{r.reference}{r.mode !== "live" ? <span className="ml-1 rounded bg-mist px-1">{r.mode === "test" ? "prueba" : "manual"}</span> : null}</td>
                  <td className="pr-3">{r.company ? <b>{r.company}</b> : null} {r.name}<br /><span className="text-slate">{r.email} · {r.country ?? "—"}{r.tax_id ? ` · ${r.tax_id}` : ""}</span></td>
                  <td className="pr-3">{r.package_id ?? "libre"}{r.kind === "in_kind" ? " · especie" : ""}</td>
                  <td className="pr-3 font-medium">{formatPrice(r.amount_cents)}</td>
                  <td className="pr-3">{statusEs[r.status] ?? r.status}{r.notes ? <><br /><span className="text-xs text-racing">{r.notes}</span></> : null}</td>
                  <td className="pr-3">
                    {r.invoice_status === "not_needed" ? "No pide" : (
                      <form action={setInvoice} className="flex gap-1"><input type="hidden" name="id" value={r.id} /><input name="number" defaultValue={r.invoice_number ?? ""} placeholder="nº factura" className={`${input} w-24`} /><Button size="sm" variant="outline">OK</Button></form>
                    )}
                  </td>
                  <td className="pr-3">
                    <form action={setPerks} className="flex gap-1"><input type="hidden" name="id" value={r.id} />
                      <select name="perks" defaultValue={r.perks_status} className={input}><option value="pending">Pendiente</option><option value="partial">Parcial</option><option value="done">Hecho</option></select>
                      <Button size="sm" variant="outline">OK</Button></form>
                  </td>
                  <td>{r.publish_consent_at && r.display !== "anonymous" ? <form action={hideFromWall}><input type="hidden" name="id" value={r.id} /><Button size="sm" variant="outline">Ocultar</Button></form> : <span className="text-slate">Anónimo</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[8px] border border-line-dark p-6">
          <h2 className="t-title">Registrar un patrocinio fuera de Stripe</h2>
          <p className="mt-1 text-sm text-slate">Transferencias, efectivo o patrocinio en especie (valóralo en euros). Cuenta en el contador como confirmado.</p>
          <form action={addManual} className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <label className="col-span-2">Nombre o empresa<input name="name" required className={`${input} w-full`} /></label>
            <label>Importe / valor (€)<input name="amount" required className={`${input} w-full`} /></label>
            <label>Tipo<select name="kind" className={`${input} w-full`}><option value="money">Dinero</option><option value="in_kind">En especie</option></select></label>
            <label>Particular / empresa<select name="party" className={`${input} w-full`}><option value="person">Particular</option><option value="company">Empresa</option></select></label>
            <label>Paquete<select name="package" className={`${input} w-full`}><option value="">—</option>{packages.map((p) => <option key={p.id} value={p.id}>{p.i18n.es?.name ?? p.id}</option>)}</select></label>
            <label>Correo<input name="email" type="email" className={`${input} w-full`} /></label>
            <label>Empresa<input name="company" className={`${input} w-full`} /></label>
            <label className="col-span-2">Nombre público<input name="publicName" className={`${input} w-full`} /></label>
            <label className="col-span-2 flex items-center gap-2"><input type="checkbox" name="publish" />Tiene permiso para salir en el muro</label>
            <label className="col-span-2">Notas<input name="notes" className={`${input} w-full`} /></label>
            <Button size="sm" className="w-fit">Registrar</Button>
          </form>
        </div>
        <div className="grid content-start gap-8">
          <div className="rounded-[8px] border border-line-dark p-6">
            <h2 className="t-title">Por país y canal</h2>
            <p className="mt-3 text-sm">{byCountry.length ? byCountry.map(([c, n]) => `${c}: ${n}`).join(" · ") : "Sin datos todavía."}</p>
            <p className="mt-2 text-sm">{byChannel.length ? byChannel.map(([c, n]) => `${c}: ${n}`).join(" · ") : ""}</p>
          </div>
          <div className="rounded-[8px] border border-line-dark p-6">
            <h2 className="t-title">Estadísticas públicas</h2>
            <p className="mt-1 text-sm text-slate">Añade el dato de Metricool con su fecha. La web enseña siempre el más reciente de cada red.</p>
            <form action={addMetric} className="mt-4 flex flex-wrap items-end gap-3 text-sm">
              <select name="platform" className={input}>{["instagram", "youtube", "tiktok", "facebook"].map((p) => <option key={p}>{p}</option>)}</select>
              <select name="metric" className={input}><option value="followers">seguidores</option><option value="views_day">visualizaciones de un día</option></select>
              <input name="value" placeholder="valor" className={`${input} w-28`} />
              <input name="date" type="date" className={input} />
              <Button size="sm" variant="outline">Añadir</Button>
            </form>
          </div>
        </div>
      </section>

      <section>
        <h2 className="t-title">Solicitudes comerciales</h2>
        <div className="mt-4 grid gap-3">
          {(requests?.data ?? []).length === 0 && <p className="text-slate">Sin solicitudes todavía.</p>}
          {(requests?.data ?? []).map((q) => (
            <article key={q.id} className="rounded-[8px] border border-line-dark p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{q.company ? `${q.company} · ` : ""}{q.name} <span className="text-slate">· {q.email}{q.phone ? ` · ${q.phone}` : ""} · {q.country ?? "—"}</span></p>
                  <p className="text-sm text-slate">{date(q.created_at)} · {q.package_id ?? q.kind}{q.budget_cents ? ` · ${formatPrice(q.budget_cents)}` : ""}</p>
                </div>
                <form action={setRequestStatus} className="flex gap-2"><input type="hidden" name="id" value={q.id} />
                  <select name="status" defaultValue={q.status} className={input}>{Object.entries(crm).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                  <Button size="sm" variant="outline">OK</Button></form>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm">{q.message}</p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
