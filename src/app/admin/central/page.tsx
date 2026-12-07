import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/container";
import { buildCentralActions, knownPaid, type ContributionRow, type OrderRow, type RequestRow } from "@/domain/central";
import { formatPrice } from "@/lib/format";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const limit = 100;
const date = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "Europe/Madrid" });
const platform: Record<string, string> = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", tiktok: "TikTok", total: "Total" };

export default async function CentralPage() {
  if (!(await currentAdmin())) redirect("/admin/login");
  const supa = db();
  if (!supa) return <Container><h1 className="t-display">Central ACM</h1><p role="status">No se puede consultar la base de datos.</p></Container>;

  const [orders, contributions, requests, metrics] = await Promise.all([
    supa.from("orders").select("id, reference, mode, status, total_cents, created_at", { count: "exact" })
      .eq("mode", "live").order("created_at", { ascending: false }).limit(limit),
    supa.from("sp_contributions").select("id, name, company, reference, kind, mode, status, amount_cents, invoice_status, perks_status", { count: "exact" })
      .in("mode", ["live", "manual"]).order("created_at", { ascending: false }).limit(limit),
    supa.from("sp_requests").select("id, name, company, status, updated_at", { count: "exact" })
      .neq("status", "rejected").order("updated_at", { ascending: false }).limit(limit),
    supa.from("sp_metrics").select("platform, value, measured_on, source").eq("metric", "followers").order("measured_on", { ascending: false }).limit(80),
  ]);
  const orderRows: OrderRow[] = orders.data ?? [];
  const contributionRows: ContributionRow[] = contributions.data ?? [];
  const requestRows: RequestRow[] = requests.data ?? [];
  const tasks = buildCentralActions(requestRows, contributionRows, orderRows);
  const known = knownPaid(orderRows, contributionRows);
  const errors = [[orders.error, "pedidos"], [contributions.error, "aportaciones"], [requests.error, "solicitudes"], [metrics.error, "audiencia"]]
    .flatMap(([error, label]) => error ? [label] : []);
  type Metric = { platform: string; value: number; measured_on: string; source: string };
  const tracked = new Map<string, Metric>();
  for (const row of metrics.data ?? []) if (!tracked.has(row.platform)) tracked.set(row.platform, row);

  return (
    <Container className="space-y-10">
      <header>
        <Link href="/admin" className="link-u">Volver al panel</Link>
        <h1 className="t-display mt-3">Central ACM</h1>
        <p className="mt-3 text-slate">Tus próximas acciones y la actividad registrada en ACM.</p>
      </header>
      {errors.length > 0 && <p role="status" className="rounded border border-line-dark p-4">No se pudo consultar: {errors.join(", ")}. Hay datos que no están disponibles en esta vista.</p>}
      <section aria-labelledby="central-tareas">
        <h2 id="central-tareas" className="t-title">Qué toca hacer</h2>
        {tasks.length ? (
          <ul className="mt-4 grid gap-3">
            {tasks.slice(0, 30).map((task) => (
              <li key={task.key} className="rounded-lg border border-line-dark p-4">
                <Link href={task.href} className="font-semibold link-u">{task.action}</Link>
                <p className="mt-1 text-slate">{task.subject} · {task.reason}</p>
              </li>
            ))}
          </ul>
        ) : <p className="mt-3">{errors.length ? "No hay acciones en los datos que sí se pudieron consultar." : "No hay acciones pendientes en esta vista."}</p>}
        {tasks.length > 30 && <p className="mt-3 text-slate">Mostrando 30 de {tasks.length} acciones detectadas.</p>}
      </section>
      <section aria-labelledby="central-cobros">
        <h2 id="central-cobros" className="t-title">Cobros registrados</h2>
        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-line-dark p-4"><dt>Tienda</dt><dd className="mt-1 text-2xl">{orders.error ? "—" : formatPrice(known.shop)}</dd></div>
          <div className="rounded-lg border border-line-dark p-4"><dt>Patrocinios</dt><dd className="mt-1 text-2xl">{contributions.error ? "—" : formatPrice(known.sponsors)}</dd></div>
        </dl>
        <p className="mt-3 text-slate">Bruto de hasta {limit} registros recientes por origen; no es el saldo del banco. Las propuestas y aportaciones en especie no cuentan como cobro. La tienda conserva su facturación en Stripe.</p>
        <p className="mt-2 text-slate">No se calcula aún lo que te deben fuera de la web: falta registrar esos acuerdos e importes.</p>
      </section>
      <section aria-labelledby="central-audiencia">
        <h2 id="central-audiencia" className="t-title">Audiencia guardada</h2>
        {tracked.size ? <ul className="mt-4 grid gap-2 sm:grid-cols-2">{[...tracked.values()].map((m) =>
          <li key={m.platform} className="rounded-lg border border-line-dark p-3">{platform[m.platform] ?? m.platform}: {Number(m.value).toLocaleString("es-ES")} <span className="text-slate">· {date.format(new Date(m.measured_on + "T12:00:00Z"))}</span></li>
        )}</ul> : <p className="mt-3">{metrics.error ? "No disponible." : "No hay métricas guardadas."}</p>}
        <p className="mt-3 text-slate">Últimas cifras guardadas en ACM; no están sincronizadas en directo.</p>
      </section>
      <p className="text-slate">El buzón de Gmail, los extractos bancarios y la emisión de facturas de servicios aún no están conectados a esta pantalla.</p>
    </Container>
  );
}
