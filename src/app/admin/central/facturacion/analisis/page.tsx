import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const eur = new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",useGrouping:"always"});
const longDate = new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeZone:"Europe/Madrid"});
const monthName = new Intl.DateTimeFormat("es-ES",{month:"short",timeZone:"UTC"});
const MAX = 1500;
const money = (n:number) => eur.format(n/100);
const num = (x:unknown) => {
  const v=Number(x);
  return x!=null && Number.isSafeInteger(v) ? v : null;
};

export default async function Analysis() {
  if (!(await currentAdmin())) redirect("/admin/login");
  const supa=db();
  if (!supa) return <Container><h1 className="t-display">Gastos e ingresos</h1><p role="status">No se puede consultar el registro.</p></Container>;
  const year=Number(new Intl.DateTimeFormat("en",{year:"numeric",timeZone:"Europe/Madrid"}).format(new Date()));
  const month=Number(new Intl.DateTimeFormat("en",{month:"numeric",timeZone:"Europe/Madrid"}).format(new Date()));
  const start=`${year}-01-01`, end=`${year+1}-01-01`;
  const [docs, shop, sponsors, issued, youtube] = await Promise.all([
    supa.from("central_expense_documents").select("issue_date,total_minor,kind,identity_match,fiscal_review,currency",{count:"exact"}).gte("issue_date",start).lt("issue_date",end).in("kind",["purchase","credit"]).order("issue_date",{ascending:false}).limit(MAX),
    supa.from("orders").select("created_at,total_cents",{count:"exact"}).eq("mode","live").in("status",["paid","in_production","shipped","delivered"]).gte("created_at",start).lt("created_at",end).order("created_at",{ascending:false}).limit(MAX),
    supa.from("sp_contributions").select("paid_at,amount_cents",{count:"exact"}).in("mode",["live","manual"]).eq("status","paid").eq("kind","money").eq("currency","eur").gte("paid_at",start).lt("paid_at",end).order("paid_at",{ascending:false}).limit(MAX),
    supa.from("central_service_invoices").select("issued_on,total_cents",{count:"exact"}).gte("issued_on",start).lt("issued_on",end).order("issued_on",{ascending:false}).limit(MAX),
    supa.from("central_payout_notices").select("notice_date,source_thread").eq("platform","youtube_adsense").gte("notice_date",start).lt("notice_date",end).order("notice_date",{ascending:false}).limit(75),
  ]);
  const months=Array.from({length:month},(_,i)=>({label:monthName.format(new Date(Date.UTC(year,i,15))),spent:null as number|null,paid:null as number|null}));
  const index=(timestamp:string)=>Number(timestamp.slice(5,7))-1;
  for(const d of docs.data??[]){
    if(d.currency!=="EUR"||d.identity_match!=="tax_id"||d.fiscal_review==="excluded")continue;
    const t=months[index(d.issue_date)], v=num(d.total_minor);
    if(t&&v!=null)t.spent=(t.spent??0)+v;
  }
  for(const d of [...(shop.data??[]).map(r=>[r.created_at,r.total_cents] as const),...(sponsors.data??[]).map(r=>[r.paid_at,r.amount_cents] as const)]){
    if(!d[0])continue;
    const t=months[index(d[0])],v=num(d[1]);
    if(t&&v!=null)t.paid=(t.paid??0)+v;
  }
  const combined=(k:"spent"|"paid")=>months.some(t=>t[k]!=null)?months.reduce((a,t)=>a+(t[k]??0),0):null;
  const totalSpent=combined("spent"), totalPaid=combined("paid");
  const issuedTotal=(issued.data??[]).reduce((a,d)=>a+(num(d.total_cents)??0),0);
  const ceiling=Math.max(1,...months.flatMap(t=>[Math.abs(t.spent??0),Math.abs(t.paid??0)]));
  const pending=(docs.data??[]).filter(d=>d.identity_match!=="tax_id"&&d.fiscal_review!=="excluded").length;
  const errors = [[docs.error,"compras"],[shop.error,"tienda"],[sponsors.error,"patrocinios"],[issued.error,"facturas emitidas"],[youtube.error,"YouTube"]].flatMap(([error,name])=>error?[name]:[]);
  const partial=[docs,shop,sponsors,issued].some(r=>Number(r.count)>(r.data?.length??0));
  const items = [
    {label:"Compras documentadas",value:docs.error?"No disponible":totalSpent==null?"Sin datos":money(totalSpent),help:"Facturas y abonos en euros con tu NIF verificado. No equivale a gasto deducible ni a cargo bancario."},
    {label:"Cobros registrados en ACM",value:shop.error||sponsors.error?"No disponible":totalPaid==null?"Sin registros":money(totalPaid),help:"Ventas pagadas y patrocinios en euros registrados como cobrados."},
    {label:"Facturado en servicios",value:issued.error?"No disponible":issued.data?.length?money(issuedTotal):"Sin registros",help:"Importe a cobrar de facturas emitidas en la Central. No se cuenta como ingreso cobrado."},
    {label:"Ahorro real",value:"Sin conciliar",help:"Hace falta el extracto bancario para medir lo que entra, lo que sale y el ahorro real."},
  ];
  return <Container className="mx-auto max-w-6xl space-y-6">
    <header className="rounded-2xl bg-midnight p-6 text-paper sm:p-9">
      <Link href="/admin/central" className="inline-flex items-center gap-2 text-sm text-paper/80"><ArrowLeft className="size-4" aria-hidden="true"/> Central ACM</Link>
      <h1 className="t-display mt-4">Gastos e ingresos</h1>
      <p className="mt-2 text-paper/80">Datos registrados en ACM durante {year}. No es un extracto bancario.</p>
    </header>
    {errors.length>0&&<p role="status" className="rounded-lg bg-mist p-4 text-sm">No se pudo consultar: {errors.join(", ")}.</p>}
    {partial&&<p role="status" className="rounded-lg bg-mist p-4 text-sm">La vista es parcial porque supera el límite de registros.</p>}
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Resumen">
      {items.map(i=><article key={i.label} className="rounded-xl border border-line-dark bg-white p-4">
        <h2 className="text-sm font-bold">{i.label}</h2><p className="mt-1 text-xl font-bold">{i.value}</p><p className="mt-2 text-xs text-slate">{i.help}</p>
      </article>)}
    </section>
    <section className="rounded-xl border border-line-dark bg-white p-4 sm:p-6" aria-labelledby="por-mes">
      <h2 id="por-mes" className="font-bold"><BarChart3 className="mr-2 inline size-5" aria-hidden="true"/>Por mes</h2>
      <p className="mb-4 text-sm text-slate">Compras por fecha de factura; patrocinios por fecha de cobro y ventas pagadas por fecha del pedido. «—» significa que no hay un registro disponible.</p>
      <div className="grid grid-cols-[2.4rem_1fr_1fr] gap-3 text-xs font-semibold sm:text-sm"><span>Mes</span><span>Compras</span><span>Cobros de ACM</span></div>
      <ul className="mt-2 divide-y divide-line-dark">{months.map((t,i)=><li className="grid grid-cols-[2.4rem_1fr_1fr] items-center gap-3 py-2 text-xs sm:text-sm" key={i}>
        <span className="capitalize">{t.label}</span>{(["spent","paid"] as const).map(k=><div key={k}>
          <div className="h-2 overflow-hidden rounded bg-mist" aria-hidden="true"><div className={`h-full rounded ${k==="spent"?"bg-racing":"bg-midnight"}`} style={{width:`${(Math.abs(t[k]??0)/ceiling)*100}%`}}/></div>
          <span className="mt-1 block">{t[k]==null?"—":money(t[k])}</span>
        </div>)}
      </li>)}</ul>
      <Link href="/admin/central/facturacion/recibidas" className="link-u mt-4 inline-block text-sm">Abrir los documentos de compra{pending ? ` · ${pending} por revisar` : ""}</Link>
    </section>
    <section className="rounded-xl border border-line-dark bg-white p-4 sm:p-6" aria-labelledby="youtube-pagos">
      <h2 id="youtube-pagos" className="font-bold">YouTube · AdSense</h2>
      <p className="mt-2 text-sm text-slate">Los avisos de transferencia no traen importe ni prueban el abono bancario. No los sumo a los cobros.</p>
      {youtube.error ? <p className="mt-3 text-sm">No se pudieron consultar los avisos.</p> : (youtube.data??[]).length ? <ul className="mt-3 space-y-2">{(youtube.data??[]).map(n=><li key={n.source_thread}>
        {/^[0-9a-f]{12,40}$/.test(n.source_thread) && <a className="link-u inline-flex items-center gap-1 text-sm" href={`https://mail.google.com/mail/u/0/#all/${n.source_thread}`} target="_blank" rel="noreferrer">Aviso de transferencia · {longDate.format(new Date(n.notice_date+"T12:00:00Z"))}<ArrowUpRight className="size-3" aria-hidden="true"/></a>}
      </li>)}</ul>:<p className="mt-3 text-sm">No hay avisos archivados en esta vista.</p>}
    </section>
  </Container>;
}
