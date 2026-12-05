import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

/** Exporta las aportaciones a CSV (solo administradores). */
export async function GET() {
  if (!(await currentAdmin())) return new Response("No autorizado", { status: 401 });
  const { data } = (await db()?.from("sp_contributions").select("reference, created_at, paid_at, status, mode, kind, package_id, amount_cents, party, name, email, company, tax_id, country, display, public_name, invoice_status, invoice_number, perks_status, source, lang").order("created_at", { ascending: false })) ?? { data: [] };
  const cols = ["reference", "created_at", "paid_at", "status", "mode", "kind", "package_id", "amount_eur", "party", "name", "email", "company", "tax_id", "country", "display", "public_name", "invoice_status", "invoice_number", "perks_status", "utm_source", "utm_campaign", "lang"];
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = (data ?? []).map((r) => {
    const src = (r.source ?? {}) as Record<string, string>;
    return [r.reference, r.created_at, r.paid_at, r.status, r.mode, r.kind, r.package_id, (r.amount_cents / 100).toFixed(2).replace(".", ","), r.party, r.name, r.email, r.company, r.tax_id, r.country, r.display, r.public_name, r.invoice_status, r.invoice_number, r.perks_status, src.utm_source, src.utm_campaign, r.lang].map(esc).join(";");
  });
  const csv = "﻿" + [cols.join(";"), ...rows].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="patrocinio-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
