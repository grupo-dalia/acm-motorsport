import { describe, expect, it } from "vitest";
import { buildCentralActions, knownPaid, type ContributionRow, type OrderRow, type RequestRow } from "./central";

const order: OrderRow = { id: "1", reference: "T-1", mode: "live", status: "paid", total_cents: 5000, created_at: "2026-12-01" };
const contribution: ContributionRow = { id: "2", reference: "P-2", name: "Prueba", company: null, mode: "manual", kind: "money", status: "paid", amount_cents: 3000, invoice_status: "pending", perks_status: "partial" };
const request: RequestRow = { id: "3", name: "Contacto", company: "Marca", status: "confirmed", updated_at: "2026-12-01" };

describe("Central ACM", () => {
  it("counts only known real monetary payments, not test, sandbox, refunds, in-kind or abandoned payments", () => {
    expect(knownPaid([order, { ...order, mode: "sandbox" }, { ...order, status: "refunded" }, { ...order, status: "pending_payment" }], [contribution, { ...contribution, mode: "test" }, { ...contribution, kind: "in_kind" }]))
      .toEqual({ shop: 5000, sponsors: 3000 });
  });
  it("prioritizes incidents and does not create invoices for store purchases or rejected requests", () => {
    const tasks = buildCentralActions([request, { ...request, status: "rejected" }], [contribution, { ...contribution, mode: "test" }], [{ ...order, status: "incident" }, order]);
    expect(tasks.map((task) => task.key)).toEqual(["pedido:1", "factura:2", "solicitud:3", "entrega:2"]);
  });
});
