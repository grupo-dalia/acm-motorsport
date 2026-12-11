import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowDownLeft, ArrowLeft, ArrowRight, BarChart3, Bell, CalendarDays, ClipboardList, FileText, Handshake, Mail, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buildCentralActions, knownPaid, type ContributionRow, type OrderRow, type RequestRow } from "@/domain/central";
import { formatPrice } from "@/lib/format";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const limit = 100;
const date = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const madrid = "Europe/Madrid";
const isoDay = new Intl.DateTimeFormat("sv-SE", { timeZone: madrid, dateStyle: "short" });
const weekday = new Intl.DateTimeFormat("es-ES", { timeZone: madrid, weekday: "short" });
const longDay = new Intl.DateTimeFormat("es-ES", { timeZone: madrid, dateStyle: "full" });
const clock = new Intl.DateTimeFormat("es-ES", { timeZone: madrid, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const officeLabel: Record<string, string> = { idea: "Idea de vídeo", avance: "Avance", decision: "Para decidir" };
const eventLabel: Record<string, string> = { rodaje: "Rodaje", directo: "Directo", publicacion: "Publicación", agenda: "Agenda" };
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

  const now = new Date();
  const todayKey = isoDay.format(now);
  // Construct the seven local calendar dates at midday so DST never skips or duplicates a date.
  const dayZero = new Date(todayKey + "T12:00:00Z");
  const days = Array.from({ length: 7 }, (_, index) => new Date(+dayZero + index * 86_400_000));
  const dayKeys = new Set(days.map((day) => isoDay.format(day)));
  const [orders, contributions, requests, metrics, inbox, inboxCheck, recentNotes, unread, schedule] = await Promise.all([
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
    view ? null : supa.from("central_updates").select("id, category, title, created_at, read_at")
      .order("read_at", { ascending: false, nullsFirst: true }).order("created_at", { ascending: false }).limit(4),
    view ? null : supa.from("central_updates").select("id", { count: "exact", head: true }).is("read_at", null),
    view ? null : supa.from("central_editorial_events").select("id, title, category, starts_at, state")
      .in("state", ["queued", "synced", "conflict"]).gte("ends_at", now.toISOString())
      .lt("starts_at", new Date(+dayZero + 7 * 86_400_000).toISOString()).order("starts_at").limit(80),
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
  const eventRows = (schedule?.data ?? []).filter((row) => dayKeys.has(isoDay.format(new Date(row.starts_at))));
  const upcoming = eventRows.slice(0, 4);
  const urgent = core.filter((task) => task.priority <= 1);
  const noteRows = recentNotes?.data ?? [];
  const unreadTotal = unread?.count;
  const block = "min-w-0 overflow-hidden rounded-xl border border-line-dark bg-white";
  const blockHead = "flex flex-wrap items-center justify-between gap-2 border-b border-line-dark px-4 py-4 sm:px-5";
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
      {view ? <header className="rounded-2xl bg-midnight px-5 py-7 text-paper sm:px-9 sm:py-10">
        <Link href="/admin/central" className="inline-flex items-center gap-2 text-sm text-paper/80 hover:text-white">
          <ArrowLeft className="size-4" aria-hidden="true" /> Central ACM
        </Link>
        <p className="mt-4 text-xs font-semibold tracking-widest text-paper/70 uppercase">ACM Motorsport</p>
        <h1 className="t-display mt-2">{current?.label ?? "Central ACM"}</h1>
        <p className="mt-2 text-paper/80">{descriptions[view]}</p>
      </header> : <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line-dark pb-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-racing uppercase">ACM Motorsport</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Central ACM</h1>
          <p className="mt-1 text-sm text-slate first-letter:uppercase">{longDay.format(now)}</p>
        </div>
        <Link href="/admin/central/oficina" aria-label="Abrir novedades de la oficina" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-dark bg-white px-3 text-sm font-semibold text-ink hover:border-racing">
          <Bell className="size-4 text-racing" aria-hidden="true" /> Avisos
          {typeof unreadTotal === "number" && unreadTotal > 0 && <span className="rounded-full bg-midnight px-2 py-0.5 text-xs text-paper">{unreadTotal}</span>}
        </Link>
      </header>}
      {errors.length > 0 && <p role="status" className="rounded-lg border border-line-dark bg-mist p-4 text-sm">No se pudo consultar: {errors.join(", ")}.</p>}

      {!view && <>
        <div className="grid items-start gap-4 md:grid-cols-2">
          <section aria-labelledby="central-novedades" className={block}>
            <div className={blockHead}>
              <h2 id="central-novedades" className="inline-flex items-center gap-2 font-bold"><Bell className="size-5 text-racing" aria-hidden="true" />Novedades</h2>
              <Link href="/admin/central/oficina" className="link-u text-sm">Abrir oficina</Link>
            </div>
            {recentNotes?.error ? <p className="px-4 py-5 text-sm text-slate" role="status">No se pudieron cargar las novedades.</p> : noteRows.length ? (
              <ul className="divide-y divide-line-dark">{noteRows.map((note) => <li key={note.id}>
                <Link href="/admin/central/oficina" className="block min-h-11 px-4 py-3 hover:bg-mist sm:px-5">
                  <span className="block break-words font-semibold text-ink">{note.title}</span>
                  <span className="text-xs text-slate">{officeLabel[note.category] ?? "Nota"} · {date.format(new Date(note.created_at))}{note.read_at ? "" : " · Sin leer"}</span>
                </Link>
              </li>)}</ul>
            ) : <p className="px-4 py-5 text-sm text-slate">Aún no hay novedades en la oficina.</p>}
          </section>
          <section aria-labelledby="central-agenda" className={block}>
            <div className={blockHead}>
              <h2 id="central-agenda" className="inline-flex items-center gap-2 font-bold"><CalendarDays className="size-5 text-racing" aria-hidden="true" />Próximos 7 días</h2>
              <Link href="/admin/central/agenda" className="link-u text-sm">{eventRows.length ? "Ver agenda" : "Añadir evento"}</Link>
            </div>
            <ol className="grid grid-cols-7 gap-1 px-2 pt-3 sm:px-4" aria-label="Calendario de contenido, próximos siete días">
              {days.map((day) => {
                const key = isoDay.format(day);
                const marked = eventRows.some((row) => isoDay.format(new Date(row.starts_at)) === key);
                return <li key={key} aria-current={key === todayKey ? "date" : undefined} aria-label={longDay.format(day) + (marked ? ", con actividad programada" : "")} className={key === todayKey ? "rounded-lg bg-midnight py-2 text-center text-paper" : "rounded-lg bg-mist py-2 text-center text-ink"}>
                  <span className="block text-xs capitalize">{weekday.format(day)}</span>
                  <strong className="block text-base">{Number(key.slice(-2))}</strong>
                  <span className={marked ? "mx-auto block size-1.5 rounded-full bg-racing" : "mx-auto block size-1.5"} aria-hidden="true" />
                </li>;
              })}
            </ol>
            {schedule?.error ? <p className="px-4 py-4 text-sm text-slate" role="status">No se pudo consultar la agenda.</p> : upcoming.length ? (
              <ul className="mt-3 divide-y divide-line-dark">{upcoming.map((event) => <li key={event.id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
                <time dateTime={event.starts_at} className="shrink-0 text-xs font-semibold text-slate">{date.format(new Date(event.starts_at))}<br />{clock.format(new Date(event.starts_at))}</time>
                <span className="min-w-0 break-words text-sm"><strong className="block">{event.title}</strong><span className="text-slate">{eventLabel[event.category] ?? "Agenda"}{event.state === "conflict" ? " · Revisar cambio" : event.state === "queued" ? " · Pendiente de sincronizar" : ""}</span></span>
              </li>)}</ul>
            ) : <p className="px-4 py-4 text-sm text-slate">No hay rodajes, directos ni publicaciones con fecha esta semana.</p>}
          </section>
        </div>
        <section className={block} aria-labelledby="central-prioridades">
          <div className={blockHead}><h2 id="central-prioridades" className="inline-flex items-center gap-2 font-bold"><ClipboardList className="size-5 text-racing" aria-hidden="true" />Qué necesita tu atención</h2><Link href="?vista=tareas" className="link-u text-sm">Ver todas las tareas</Link></div>
          {urgent.length ? list(urgent, 3) : <p className="px-4 py-4 text-sm text-slate">{orders.error || contributions.error || requests.error ? "No se pudieron comprobar todas las acciones urgentes." : "No se han detectado acciones urgentes en pedidos, facturas o patrocinios."}</p>}
        </section>
        {tracked.size > 0 && <section aria-label="Últimas cifras de audiencia guardadas" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[...tracked.values()].filter((item) => item.platform !== "total").map((item) => <Link key={item.platform} href="?vista=audiencia" className="rounded-xl border border-line-dark bg-white p-3 hover:border-racing sm:p-4">
            <span className="block text-sm font-semibold text-ink">{platform[item.platform] ?? item.platform}</span>
            <strong className="block text-lg text-ink">{Number(item.value).toLocaleString("es-ES")}</strong>
            <span className="text-xs text-slate">Dato del {date.format(new Date(item.measured_on + "T12:00:00Z"))}</span>
          </Link>)}
        </section>}
        <section className={block} aria-labelledby="central-marca">
          <div className={blockHead}><h2 id="central-marca" className="inline-flex items-center gap-2 font-bold"><Handshake className="size-5 text-racing" aria-hidden="true" />Seguimiento de marcas</h2><Link href="?vista=correo" className="link-u text-sm">Ver seguimientos</Link></div>
          {inbox.error ? <p className="px-4 py-4 text-sm text-slate" role="status">No se pudo consultar el seguimiento.</p> : mailRows.length ? (
            <ul className="divide-y divide-line-dark">{mailRows.slice(0, 3).map((mail) => <li key={mail.source_key} className="px-4 py-3 sm:px-5">
              <Link href="?vista=correo" className="block break-words text-sm font-semibold text-ink hover:underline">{mail.title}</Link>
              <p className="mt-1 break-words text-xs text-slate">{date.format(new Date(mail.observed_at))} · {mail.summary}</p>
            </li>)}</ul>
          ) : <p className="px-4 py-4 text-sm text-slate">No hay seguimientos abiertos importados.</p>}
        </section>
        <Link href="/admin/central/facturacion/analisis" className="inline-flex min-h-11 items-center gap-2 font-semibold link-u">Gastos e ingresos <ArrowRight className="size-4" aria-hidden="true" /></Link>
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
