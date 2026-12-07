export type RequestRow = {
  id: string; name: string; company: string | null; status: string; updated_at: string;
};
export type ContributionRow = {
  id: string; name: string; company: string | null; reference: string; kind: string; mode: string;
  status: string; amount_cents: number; invoice_status: string; perks_status: string;
};
export type OrderRow = {
  id: string; reference: string; mode: string; status: string; total_cents: number; created_at: string;
};
export type CentralAction = {
  key: string; action: string; subject: string; reason: string; href: string; priority: number;
};

const nextRequest: Record<string, [string, string, number]> = {
  new: ["Responder solicitud", "Nuevo contacto", 1],
  negotiating: ["Revisar la negociación", "En negociación", 3],
  proposal_sent: ["Revisar el seguimiento", "Propuesta enviada", 4],
  contacted: ["Revisar si hay respuesta", "Contacto iniciado", 5],
  confirmed: ["Comprobar acuerdo y entregables", "Acuerdo confirmado; no implica cobro", 3],
  renewal_pending: ["Revisar la renovación", "Renovación pendiente", 3],
};

export function buildCentralActions(requests: readonly RequestRow[], contributions: readonly ContributionRow[], orders: readonly OrderRow[]) {
  const rows: CentralAction[] = [];
  for (const r of requests) {
    const next = nextRequest[r.status];
    if (next) rows.push({ key: `solicitud:${r.id}`, action: next[0], reason: next[1], priority: next[2], subject: r.company || r.name, href: "/admin/patrocinio" });
  }
  for (const c of contributions) {
    if (c.mode !== "live" && c.mode !== "manual") continue;
    const base = { subject: c.company || c.name, href: "/admin/patrocinio" };
    if (c.status === "disputed") rows.push({ ...base, key: `disputa:${c.id}`, action: "Revisar pago en disputa", reason: c.reference, priority: 0 });
    if (c.status !== "paid") continue;
    if (c.invoice_status === "pending") rows.push({ ...base, key: `factura:${c.id}`, action: "Preparar factura de patrocinio", reason: c.reference, priority: 1 });
    if (c.perks_status !== "done") rows.push({ ...base, key: `entrega:${c.id}`, action: "Revisar la contraprestación", reason: c.reference, priority: 3 });
  }
  for (const o of orders) {
    if (o.mode === "live" && o.status === "incident") rows.push({
      key: `pedido:${o.id}`, action: "Revisar incidencia de tienda", subject: o.reference, href: "/admin", reason: "Pedido real", priority: 0,
    });
  }
  return rows.sort((a, b) => a.priority - b.priority);
}

export function knownPaid(orders: readonly OrderRow[], contributions: readonly ContributionRow[]) {
  return {
    shop: orders.filter((r) => r.mode === "live" && ["paid", "in_production", "shipped", "delivered"].includes(r.status)).reduce((acc, r) => acc + r.total_cents, 0),
    sponsors: contributions.filter((r) => ["live", "manual"].includes(r.mode) && r.kind === "money" && r.status === "paid").reduce((acc, r) => acc + r.amount_cents, 0),
  };
}
