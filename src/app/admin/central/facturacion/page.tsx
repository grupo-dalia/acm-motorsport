import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { formatPrice } from "@/lib/format";
import { addBillingDraft, configureBillingSeries, issueBillingDraft } from "./actions";

export const dynamic = "force-dynamic";
const input = "w-full rounded-md border border-line-dark bg-white px-3 py-2";
const button = "rounded-md bg-midnight px-4 py-2 font-semibold text-paper hover:bg-land";
const date = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const errors: Record<string,string> = {
  db:"No se puede consultar facturación.", config:"No se pudo configurar la serie. Revisa el último número o si la serie ya está configurada.",
  year:"La emisión de este ejercicio necesita un sistema fiscal compatible.", review:"Confirma los datos, los impuestos y que esta factura no se emitió ya.",
  issue:"No se pudo emitir. La serie y el número no se han consumido si la operación falló.",
  draft:"Revisa los datos, las fechas y los importes del borrador.",
};
const okText: Record<string,string> = { series:"Serie guardada. Ya puedes revisar y emitir.", issued:"Factura emitida y guardada. Descarga el PDF en el libro de facturas.", draft:"Factura preparada. No se ha asignado número." };

export default async function BillingPage({searchParams}: {searchParams: Promise<{error?: string; ok?: string}>}) {
  if (!(await currentAdmin())) redirect("/admin/login");
  const {error, ok} = await searchParams;
  const supa = db();
  const [drafts, issued, series] = await Promise.all([
    supa?.from("central_service_drafts").select("*").order("created_at", {ascending:false}).limit(75),
    supa?.from("central_service_invoices").select("id,draft_id,display_number,issued_on,total_cents,snapshot").order("issued_at", {ascending:false}).limit(150),
    supa?.from("central_service_series").select("issuer_nif,fiscal_year,prefix,last_number").eq("fiscal_year",2026),
  ]);
  if (!supa || drafts?.error || issued?.error || series?.error) return <Container><h1 className="t-display">Facturación de servicios</h1><p role="status">No se puede consultar el libro de facturas.</p></Container>;
  const issuedIds = new Set((issued?.data ?? []).map((r)=>r.draft_id));
  const pending = (drafts?.data ?? []).filter((r)=>!issuedIds.has(r.id));
  const settings = new Map((series?.data ?? []).map((r)=>[r.issuer_nif,r]));
  const todayYear=Number(new Intl.DateTimeFormat("en",{year:"numeric",timeZone:"Europe/Madrid"}).format(new Date()));

  return <Container className="mx-auto max-w-5xl space-y-8">
    <header className="rounded-2xl bg-midnight p-6 text-paper sm:p-9">
      <Link href="/admin/central?vista=facturas" className="link-u text-sm">Volver a la Central</Link>
      <h1 className="t-display mt-3">Facturación de servicios</h1>
      <p className="mt-2">Emite con número correlativo, descarga el PDF y conserva el registro.</p>
      <div className="mt-3 flex flex-wrap gap-4">
        <Link href="/admin/central/facturacion/recibidas" className="link-u">Facturas recibidas →</Link>
        <Link href="/admin/central/facturacion/analisis" className="link-u">Análisis de gastos e ingresos →</Link>
      </div>
    </header>
    {error && <p role="alert" className="rounded-lg bg-mist p-4">{errors[error] ?? errors.db}</p>}
    {ok && <p role="status" className="rounded-lg bg-mist p-4">{okText[ok] ?? "Cambios guardados."}</p>}
    <section className="space-y-4">
      <h2 className="t-title">Por emitir</h2>
      {!pending.length && <p>No hay facturas pendientes en esta vista.</p>}
      {pending.map((r)=>{
        const config=settings.get(r.issuer_nif);
        const vat=Math.round(r.base_cents*r.vat_bps/10000);
        const withholding=Math.round(r.base_cents*r.withholding_bps/10000);
        return <article className="space-y-3 rounded-xl border border-line-dark bg-white p-5" key={r.id}>
          <div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold">{r.client_name}</h3><span className="font-bold">{formatPrice(r.base_cents+vat-withholding)}</span></div>
          <p>{r.concept}</p>
          <p className="text-sm text-slate">{(r.service_dates as string[]).map((d)=>date.format(new Date(d+"T12:00:00Z"))).join(" · ")}</p>
          <p className="text-sm">Base {formatPrice(r.base_cents)} · IVA {r.vat_bps/100} % ({formatPrice(vat)}) · IRPF {r.withholding_bps/100} % ({formatPrice(withholding)})</p>
          <details className="text-sm"><summary className="cursor-pointer">Datos fiscales</summary><p className="mt-2">Emisor: {r.issuer_name} · {r.issuer_nif} · {r.issuer_address}</p><p>Cliente: {r.client_name} · {r.client_nif} · {r.client_address}</p></details>
          {todayYear!==2026 ? <p>La emisión de este ejercicio no está habilitada en ACM.</p> : config ? (
            <form action={issueBillingDraft} className="space-y-3 border-t border-line-dark pt-4">
              <input type="hidden" name="draft" value={r.id} />
              <p className="font-medium">Siguiente número: {config.prefix}-{String(config.last_number+1).padStart(3,"0")}</p>
              <label className="block text-sm"><input type="checkbox" className="mr-2" name="reviewed" required />He revisado destinatario, fechas e impuestos. Este servicio no está facturado en otro sistema.</label>
              <label className="block text-sm"><input type="checkbox" className="mr-2" name="issue" required />Quiero emitirla ahora con la fecha de hoy. Si requiere una corrección después, no se edita el original.</label>
              <button className={button}>Emitir y guardar</button>
            </form>
          ) : (
            <form action={configureBillingSeries} className="space-y-3 border-t border-line-dark pt-4">
              <p className="font-semibold">Configura la serie una sola vez</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm">Prefijo de la serie<input className={input} name="prefix" defaultValue="2026" maxLength={21} required /></label>
                <label className="text-sm">Último número emitido<input className={input} name="last" type="number" min={0} max={999999} placeholder="0 solo si no existe ninguna" required /></label>
              </div>
              <input type="hidden" name="draft" value={r.id} />
              <label className="block text-sm"><input type="checkbox" className="mr-2" name="verified" required />He comprobado también mis facturas fuera de ACM. Esta serie y su último número son correctos.</label>
              <button className={button}>Guardar serie</button>
            </form>
          )}
        </article>;
      })}
    </section>
    <section className="rounded-xl border border-line-dark bg-white p-5">
      <h2 className="t-title">Libro de facturas emitidas</h2>
      <p className="mt-2 text-sm text-slate">Aquí se guardan las facturas de servicios emitidas desde la Central. No modifica ni duplica las de Stripe.</p>
      {issued?.data?.length ? <ul className="mt-4 divide-y divide-line-dark">{issued.data.map((r)=><li className="flex flex-wrap items-center justify-between gap-2 py-3" key={r.id}>
        <div><p className="font-bold">{r.display_number} · {r.snapshot.client_name}</p><p className="text-sm">{date.format(new Date(r.issued_on+"T12:00:00Z"))} · {formatPrice(r.total_cents)}</p></div>
        <a className="link-u" href={`/admin/central/facturacion/${r.id}/pdf?v=acm-2`}>Descargar PDF ACM</a>
      </li>)}</ul> : <p className="mt-3">Aún no se ha emitido ninguna factura aquí.</p>}
    </section>
    <details className="rounded-xl border border-line-dark bg-white p-5">
      <summary className="cursor-pointer font-bold">Preparar otra factura</summary>
      <form className="mt-4 grid gap-3 sm:grid-cols-2" action={addBillingDraft}>
        <label className="text-sm">Nombre del cliente<input name="client" className={input} maxLength={120} required /></label>
        <label className="text-sm">NIF del cliente<input name="nif" className={input} maxLength={16} required /></label>
        <label className="text-sm sm:col-span-2">Domicilio fiscal<textarea name="address" className={input} maxLength={220} required /></label>
        <label className="text-sm sm:col-span-2">Concepto<textarea name="concept" className={input} maxLength={300} required /></label>
        <label className="text-sm sm:col-span-2">Fechas del servicio (AAAA-MM-DD, separadas por comas)<input name="dates" className={input} placeholder="2026-12-07" required /></label>
        <label className="text-sm">Base en euros<input name="base" inputMode="decimal" className={input} required /></label>
        <label className="text-sm">IVA (%)<input name="vat" inputMode="decimal" className={input} required /></label>
        <label className="text-sm">Retención IRPF (%)<input name="withholding" inputMode="decimal" className={input} required /></label>
        <div className="sm:col-span-2"><button className={button}>Guardar sin emitir</button></div>
      </form>
    </details>
    <p className="text-sm text-slate">Emisión de servicios para 2026. No remite registros a Hacienda, no es un sistema VERI*FACTU y no envía correos.</p>
  </Container>;
}
