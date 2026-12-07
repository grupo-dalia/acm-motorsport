import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowDownLeft, ArrowLeft, ArrowRight, BarChart3, ClipboardList, FileText, Handshake, Mail, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buildCentralActions, knownPaid, type ContributionRow, type OrderRow, type RequestRow } from "@/domain/central";
import { formatPrice } from "@/lib/format";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const limit = 100;
const date = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const platform: Record<string, string> = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", tiktok: "TikTok", total: "Total" };
const views = ["tareas", "patrocinios", "cobros", "facturas", "audiencia", "correo"] as const;
type View = (typeof views)[number];
const descriptions: Record<View, string> = {
  tareas: "Acciones urgentes y próximos pasos", patrocinios: "Solicitudes, acuerdos y entregables",
  cobros: "Tienda y aportaciones registradas", facturas: "Patrocinios por facturar",
  audiencia: "Últimas cifras guardadas en ACM", correo: "Seguimientos de marcas seleccionados",
};

export default async function CentralPage({ searchParams }: { searchParams: Promise<{ vista?: string | string[] }> }) {
  if (!(await currentAdmin())) redirect("/admin/login");
  const { vista } = await searchParams;
  const view = views.find((v) => v === vista);
  const supa = db();
  if (!supa) return <Container><h1 className="t-display">Central ACM</h1><p role="status">No se puede consultar la base de datos.</p></Container>;

  const [orders, contributions, requests, metrics, inbox, inboxCheck] = await Promise.all([
    supa.from("orders").select("id, reference, mode, status, total_cents, created_at", { count: "exact" })
      .eq("mode", "live").order("created_at", { ascending: false }).limit(limit),
    supa.from("sp_contributions").select("id, name, company, reference, kind, mode, status, amount_cents, invoice_status, perks_status", { count: "exact" })
      .in("mode", ["live", "manual"]).order("created_at", { ascending: false }).limit(limit),
    supa.from("sp_requests").select("id, name, company, status, updated_at", { count: "exact" })
      .neq("status", "rejected").order("updated_at", { ascending: false }).limit(limit),
    supa.from("sp_metrics").select("platform, value, measured_on, source").eq("metric", "followers").order("measured_on", { ascending: false }).limit(80),
    supa.from("central_inbox").select("source_key, title, summary, observed_at", { count: "exact" }).eq("source", "gmail").eq("status", "open")
      .order("observed_at", { ascending: false }).limit(30),
    supa.from("central_inbox").select("observed_at").eq("source", "gmail").order("observed_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  const orderRows: OrderRow[] = orders.data ?? [];
  const contributionRows: ContributionRow[] = contributions.data ?? [];
  const requestRows: RequestRow[] = requests.data ?? [];
  const mailRows = (inbox.data ?? []).filter((row) => /^[0-9a-f]{12,40}$/.test(row.source_key));
  const mailStatus = inbox.error ? "No conectado" : inboxCheck.data ? "Importación registrada" : "Sin sincronizar";
  const core = buildCentralActions(requestRows, contributionRows, orderRows);
  const todo = [...core.slice(0, core.filter((t) => t.priority <= 1).length),
    ...mailRows.map((m) => ({ key: `correo:${m.source_key}`, action: m.title, subject: "Correo", reason: m.summary || "Seguimiento de patrocinio", href: "?vista=correo" })),
    ...core.filter((t) => t.priority > 1)];
  const invoices = core.filter((t) => t.key.startsWith("factura:"));
  const sponsorTasks = core.filter((t) => !t.key.startsWith("pedido:") && !t.key.startsWith("factura:"));
  const known = knownPaid(orderRows, contributionRows);
  const errors = [[orders.error, "pedidos"], [contributions.error, "aportaciones"], [requests.error, "solicitudes"], [metrics.error, "audiencia"]]
    .flatMap(([error, label]) => error ? [label] : []);
  type Metric = { platform: string; value: number; measured_on: string; source: string };
  const tracked = new Map<string, Metric>();
  for (const row of metrics.data ?? []) if (!tracked.has(row.platform)) tracked.set(row.platform, row);

  const tiles = [
    { view: "tareas", label: "Qué toca hacer", value: String(todo.length), icon: ClipboardList, accent: true },
    { view: "patrocinios", label: "Patrocinios", value: requests.error ? "—" : String(requests.count ?? requestRows.length), icon: Handshake },
    { view: "cobros", label: "Cobros", value: orders.error || contributions.error ? "Ver desglose" : formatPrice(known.shop + known.sponsors), icon: Wallet },
    { view: "facturas", label: "Facturas", value: contributions.error ? "—" : String(invoices.length), icon: FileText },
    { view: "audiencia", label: "Audiencia", value: metrics.error ? "—" : tracked.size ? "Ver cifras" : "Sin registros", icon: BarChart3 },
    { view: "correo", label: "Correo", value: inboxCheck.data ? String(inbox.count ?? mailRows.length) : mailStatus, icon: Mail },
  ] as const;
  const current = tiles.find((t) => t.view === view);
  const list = (items: readonly { key: string; action: string; subject: string; reason: string; href: string }[], maximum = 30) => items.length ? (
    <ul className="divide-y divide-line-dark">{items.slice(0, maximum).map((item) => (
      <li key={item.key}><Link href={item.href} className="group flex items-center justify-between gap-4 px-4 py-4 hover:bg-mist sm:px-6">
        <span className="min-w-0"><span className="block font-semibold text-ink">{item.action}</span><span className="block break-words text-sm text-slate">{item.subject} · {item.reason}</span></span>
        <ArrowRight className="size-4 shrink-0 text-slate group-hover:text-racing" aria-hidden="true" />
      </Link></li>
    ))}</ul>
  ) : <p className="px-4 py-5 text-slate sm:px-6">No hay acciones en los datos consultados.</p>;

  return (
    <Container className="mx-auto max-w-6xl space-y-6">
      <header className="rounded-2xl bg-midnight px-5 py-7 text-paper sm:px-9 sm:py-10">
        <Link href={view ? "/admin/central" : "/admin"} className="inline-flex items-center gap-2 text-sm text-paper/80 hover:text-white">
          <ArrowLeft className="size-4" aria-hidden="true" /> {view ? "Central ACM" : "Panel de administración"}
        </Link>
        <p className="mt-4 text-xs font-semibold tracking-widest text-paper/70 uppercase">ACM Motorsport</p>
        <h1 className="t-display mt-2">{current?.label ?? "Central ACM"}</h1>
        <p className="mt-2 text-paper/80">{view ? descriptions[view] : "Entra, mira qué toca y ve directo al detalle."}</p>
      </header>
      {errors.length > 0 && <p role="status" className="rounded-lg border border-line-dark bg-mist p-4 text-sm">No se pudo consultar: {errors.join(", ")}.</p>}

      {!view && <>
        <Link href="/admin/central/oficina" className="group flex items-center justify-between gap-4 rounded-xl border border-racing/45 bg-white p-4 hover:border-racing sm:p-5">
          <span><span className="block font-bold">Oficina de contenido</span><span className="block text-sm text-slate">Novedades de Martín: ideas, avances y decisiones</span></span>
          <ArrowRight className="size-5 shrink-0 text-racing" aria-hidden="true" />
        </Link>
        <Link href="/admin/central/agenda" className="group flex items-center justify-between gap-4 rounded-xl border border-line-dark bg-white p-4 hover:border-racing sm:p-5">
          <span><span className="font-bold">Agenda de contenido</span><span className="block text-sm text-slate">Pon fecha a tus ideas, rodajes y directos</span></span>
          <ArrowRight className="size-5 shrink-0 text-racing" aria-hidden="true" />
        </Link>
        <Link href="/admin/central/facturacion/analisis" className="group flex items-center justify-between gap-4 rounded-xl border border-racing/45 bg-white p-4 hover:border-racing sm:p-5">
          <span><span className="font-bold">Gastos e ingresos</span><span className="block text-sm text-slate">Compras, cobros y pagos pendientes de verificar</span></span>
          <ArrowRight className="size-5 shrink-0 text-racing" aria-hidden="true" />
        </Link>
        <nav className="grid grid-cols-2 gap-3 lg:grid-cols-3" aria-label="Áreas de la Central">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            const tone = "accent" in tile ? "border-racing/45 bg-white" : "border-line-dark bg-white";
            return <Link key={tile.view} href={`?vista=${tile.view}`} className={`group flex min-h-32 min-w-0 flex-col gap-2 rounded-xl border p-3.5 transition hover:border-racing sm:p-5 ${tone}`}>
              <span className="flex items-center justify-between"><Icon className="size-5 text-racing" aria-hidden="true" /><ArrowRight className="size-4 text-slate group-hover:text-racing" aria-hidden="true" /></span>
              <span className="break-words text-sm font-semibold text-ink">{tile.label}</span>
              <span className="block break-words text-lg leading-tight font-bold sm:text-xl">{tile.value}</span>
            </Link>;
          })}
        </nav>
        <section className="overflow-hidden rounded-xl border border-line-dark bg-white" aria-labelledby="central-prioridades">
          <div className="flex items-center justify-between gap-2 border-b border-line-dark px-4 py-4 sm:px-6"><h2 id="central-prioridades" className="font-semibold">Lo primero</h2><Link href="?vista=tareas" className="link-u text-sm">Ver todo</Link></div>
          {list(todo, 3)}
        </section>
      </>}

      {view === "tareas" && <section className="overflow-hidden rounded-xl border border-line-dark bg-white">{list(todo)}{todo.length > 30 && <p className="p-4 text-sm text-slate">Mostrando 30 de {todo.length} acciones detectadas.</p>}</section>}
      {view === "patrocinios" && <section className="overflow-hidden rounded-xl border border-line-dark bg-white">{list(sponsorTasks)}<div className="px-4 py-4"><Link href="/admin/patrocinio" className="link-u">Abrir gestión de patrocinios</Link></div></section>}
      {view === "facturas" && <section className="overflow-hidden rounded-xl border border-line-dark bg-white"><div className="p-4"><Link className="link-u font-semibold" href="/admin/central/facturacion">Abrir facturación de servicios →</Link></div>{list(invoices)}<p className="px-4 py-4 text-sm text-slate">La tienda conserva sus facturas en Stripe. Las solicitudes de patrocinio aparecen debajo.</p></section>}
      {view === "cobros" && <section>
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line-dark bg-white p-4"><dt><ArrowDownLeft className="mr-1 inline size-4" aria-hidden="true" />Tienda</dt><dd className="mt-1 text-xl font-bold">{orders.error ? "—" : formatPrice(known.shop)}</dd></div>
          <div className="rounded-xl border border-line-dark bg-white p-4"><dt>Patrocinios</dt><dd className="mt-1 text-xl font-bold">{contributions.error ? "—" : formatPrice(known.sponsors)}</dd></div>
        </dl>
        <p className="mt-3 text-sm text-slate">Importes brutos de hasta {limit} registros recientes por origen, no saldo del banco. No se incluyen propuestas, aportaciones en especie ni acuerdos sin registrar.</p>
      </section>}
      {view === "audiencia" && <section className="rounded-xl border border-line-dark bg-white p-4 sm:p-6">
        {tracked.size ? <ul className="grid gap-2 sm:grid-cols-2">{[...tracked.values()].map((m) =>
          <li key={m.platform} className="rounded-lg border border-line-dark p-3">{platform[m.platform] ?? m.platform}: {Number(m.value).toLocaleString("es-ES")} <span className="text-sm text-slate">· {date.format(new Date(m.measured_on + "T12:00:00Z"))}</span></li>
        )}</ul> : <p>{metrics.error ? "No disponible." : "No hay métricas guardadas."}</p>}
        <p className="mt-3 text-sm text-slate">Cifras guardadas en ACM; no equivale a una conexión en directo con Metricool.</p>
      </section>}
      {view === "correo" && <section className="rounded-xl border border-line-dark bg-white p-4 sm:p-6">
        <p className="font-semibold">{mailStatus}</p>
        {inboxCheck.data?.observed_at && <p className="text-sm text-slate">Último seguimiento guardado: {date.format(new Date(inboxCheck.data.observed_at))}.</p>}
        {mailRows.length ? <ul className="mt-4 space-y-3">{mailRows.map((m) => <li key={m.source_key} className="rounded-lg border border-line-dark p-3"><a className="link-u font-semibold" href={`https://mail.google.com/mail/u/0/#all/${m.source_key}`} target="_blank" rel="noreferrer">{m.title}</a><p className="break-words text-sm text-slate">{m.summary}</p></li>)}</ul> : <p className="mt-2 text-sm text-slate">{inbox.error ? "El buzón de seguimientos aún no está habilitado." : "No hay seguimientos abiertos importados."}</p>}
      </section>}
    </Container>
  );
}
