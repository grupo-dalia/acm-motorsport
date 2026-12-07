import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileCheck2, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const root = "/admin/central/facturacion/recibidas";
type Invoice = {
  id: string; kind: string; identity_match: string; provider: string; provider_tax_id: string | null;
  invoice_number: string; issue_date: string; currency: string; base_minor: number | null;
  tax_minor: number | null; total_minor: number | null; vat_bps: number | null;
  source_thread: string; notes: string;
};
const date = new Intl.DateTimeFormat("es-ES", { dateStyle:"medium", timeZone:"Europe/Madrid" });
const eur = new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",useGrouping:"always"});
const category: Record<string,string> = {
  tax_id:"NIF del destinatario verificado",full_name:"Nombre completo · NIF por verificar",
  account_only:"Titular por confirmar",supplier_tax_id:"Autofactura · ingreso",
};
function amount(value: number | null, currency: string) {
  return value == null ? "—" : new Intl.NumberFormat("es-ES",{style:"currency",currency,useGrouping:"always"}).format(value/100);
}

export default async function ReceivedInvoices({searchParams}: {searchParams: Promise<{grupo?: string}>}) {
  if (!(await currentAdmin())) redirect("/admin/login");
  const {grupo} = await searchParams;
  const supa = db();
  const result = await supa?.from("central_expense_documents")
    .select("id,kind,identity_match,provider,provider_tax_id,invoice_number,issue_date,currency,base_minor,tax_minor,total_minor,vat_bps,source_thread,notes",{count:"exact"})
    .order("issue_date",{ascending:false}).limit(150);
  const items: Invoice[] = result?.data ?? [];
  const purchases=items.filter((x)=>x.kind==="purchase"&&x.identity_match==="tax_id"), income=items.filter((x)=>x.kind==="self_billing"), needsReview=items.filter((x)=>["full_name","account_only"].includes(x.identity_match));
  const purchasesEuro=purchases.filter((x)=>x.currency==="EUR").reduce((n,x)=>n+(x.total_minor??0),0);
  const groups = [{id:"todos",label:"Todos",list:items},{id:"nif",label:"NIF verificado",list:purchases},{id:"revisar",label:"Por revisar",list:needsReview},{id:"ingresos",label:"Autofacturas",list:income}] as const;
  const selected=groups.find((x)=>x.id===grupo)??groups[0];

  return <Container className="mx-auto max-w-6xl space-y-6">
    <header className="rounded-2xl bg-midnight p-6 text-paper sm:p-9">
      <Link href="/admin/central/facturacion" className="inline-flex items-center gap-2 text-sm text-paper/80"><ArrowLeft className="size-4" aria-hidden="true"/> Facturación</Link>
      <h1 className="t-display mt-4">Facturas recibidas</h1>
      <p className="mt-2 text-paper/80">Compras, abonos y autofacturas, con sus datos y el correo original.</p>
    </header>
    {(!result || result.error) && <p role="status">No se pudo consultar el registro documental.</p>}
    {result && !result.error && <>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line-dark bg-white p-4"><p className="font-semibold"><FileCheck2 className="mr-2 inline size-4" aria-hidden="true"/>{items.length} documentos revisados</p><p className="text-sm text-slate">Se separan compras, abonos y autofacturas.</p></div>
        <div className="rounded-xl border border-line-dark bg-white p-4"><p className="font-semibold"><Wallet className="mr-2 inline size-4" aria-hidden="true"/>{eur.format(purchasesEuro/100)}</p><p className="text-sm text-slate">Total documental en euros de compras con NIF verificado. No equivale a gasto deducible.</p></div>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label="Tipo de documento">
        {groups.map(g=><Link aria-current={g.id===selected.id?"page":undefined} className={`rounded-lg border px-3 py-2 text-sm font-semibold ${g.id===selected.id?"border-midnight bg-midnight text-paper":"border-line-dark bg-white"}`} key={g.id} href={`${root}?grupo=${g.id}`}>{g.label} · {g.list.length}</Link>)}
      </nav>
      {selected.list.length ? <ul className="space-y-3">{selected.list.map(d=><li className="space-y-2 rounded-xl border border-line-dark bg-white p-4" key={d.id}>
        <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-bold">{d.provider}</p><p className="font-bold">{amount(d.total_minor,d.currency)}</p></div>
        <p className="text-sm text-slate">{date.format(new Date(d.issue_date+"T12:00:00Z"))} · {d.invoice_number} · {d.kind==="credit"?"Abono · ":""}{category[d.identity_match]??"Revisar"}</p>
        <p className="text-sm">Base {amount(d.base_minor,d.currency)} · IVA {d.vat_bps==null?"—":`${d.vat_bps/100} %`} ({amount(d.tax_minor,d.currency)})</p>
        {d.provider_tax_id && <p className="text-sm text-slate">Identificador del proveedor: {d.provider_tax_id}</p>}
        {d.notes && <p className="text-sm text-slate">{d.notes}</p>}
        {/^[0-9a-f]{12,40}$/.test(d.source_thread) && <a className="link-u inline-flex items-center gap-1 text-sm" href={`https://mail.google.com/mail/u/0/#all/${d.source_thread}`} target="_blank" rel="noreferrer">Abrir correo y PDF original <ArrowUpRight className="size-3" aria-hidden="true"/></a>}
      </li>)}</ul> : <p>No hay documentos en este grupo.</p>}
      {Number(result.count)>items.length && <p className="text-sm text-slate">Mostrando los {items.length} más recientes de {result.count}.</p>}
      <p className="text-sm text-slate">No se mezclan monedas ni se presume la deducibilidad. No incluye los avisos sin PDF adjunto.</p>
    </>}
  </Container>;
}
