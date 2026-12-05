import "server-only";
import { db } from "@/lib/supabase/service";
import { stripe, vatRate } from "@/integrations/payments/stripe";
import { absoluteUrl } from "@/lib/site";
import { chargeCents, newReference, progress, wallName, TERMS_VERSION, type ContributionInput, type Lang, type Progress, type SpPackage } from "@/domain/sponsorship";

/**
 * Patrocinio: acceso a datos (Supabase, service_role) y cobro (Stripe Checkout).
 * Va aparte de la tienda: no crea pedidos ni toca Printful. El webhook distingue por metadata.kind = "sponsorship".
 */

export const SEASON = "2027";

type Row = Record<string, unknown>;
const toPackage = (r: Row): SpPackage => ({
  id: r.id as string,
  seasonId: r.season_id as string,
  position: r.position as number,
  priceCents: (r.price_cents as number | null) ?? null,
  minCents: (r.min_cents as number | null) ?? null,
  directCheckout: r.direct_checkout as boolean,
  physical: r.physical as boolean,
  slotsTotal: (r.slots_total as number | null) ?? null,
  active: r.active as boolean,
  i18n: (r.i18n as SpPackage["i18n"]) ?? {},
});

export async function listPackages(opts: { includeInactive?: boolean } = {}): Promise<SpPackage[]> {
  const supa = db();
  if (!supa) return [];
  let q = supa.from("sp_packages").select("*").eq("season_id", SEASON).order("position");
  if (!opts.includeInactive) q = q.eq("active", true);
  const { data } = await q;
  return (data ?? []).map(toPackage);
}

export type Season = { id: string; title: string; targetCents: number | null; targetPublished: boolean };
export async function getSeason(): Promise<Season | null> {
  const { data } = (await db()?.from("sp_seasons").select("*").eq("id", SEASON).maybeSingle()) ?? { data: null };
  return data ? { id: data.id, title: data.title, targetCents: data.target_cents, targetPublished: data.target_published } : null;
}

export type Metric = { platform: string; metric: string; value: number; measuredOn: string; note: string | null };
export async function latestMetrics(): Promise<Metric[]> {
  const { data } = (await db()?.from("sp_metrics").select("platform, metric, value, measured_on, note").order("measured_on", { ascending: false }).limit(200)) ?? { data: [] };
  const seen = new Set<string>();
  const out: Metric[] = [];
  for (const r of data ?? []) {
    const k = `${r.platform}:${r.metric}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ platform: r.platform, metric: r.metric, value: Number(r.value), measuredOn: r.measured_on, note: r.note });
  }
  return out;
}

export type PublicSupport = { progress: Progress; wall: { name: string; tier: string | null; country: string | null }[]; anonymous: number; countries: string[] };

/** Lo único público: totales de lo cobrado de verdad y los nombres con permiso. Nunca correos ni importes individuales. */
export async function publicSupport(): Promise<PublicSupport> {
  const season = await getSeason();
  const { data } = (await db()
    ?.from("sp_contributions")
    .select("status, mode, amount_cents, kind, display, public_name, name, company, publish_consent_at, package_id, country, paid_at")
    .eq("season_id", SEASON)
    .in("status", ["paid"])
    .neq("mode", "test")
    .order("paid_at", { ascending: false })
    .limit(2000)) ?? { data: [] };
  const rows = data ?? [];
  const prog = progress(rows.map((r) => ({ status: r.status, mode: r.mode, amountCents: r.amount_cents, kind: r.kind })), season?.targetCents ?? null, season?.targetPublished ?? false);
  const wall: PublicSupport["wall"] = [];
  let anonymous = 0;
  for (const r of rows) {
    const name = wallName({ display: r.display, publicName: r.public_name, name: r.name, company: r.company, publishConsent: Boolean(r.publish_consent_at) });
    if (name) wall.push({ name, tier: r.package_id, country: r.country });
    else anonymous++;
  }
  const countries = [...new Set(rows.map((r) => r.country).filter(Boolean))] as string[];
  return { progress: prog, wall, anonymous, countries };
}

/** Modo según la clave de Stripe: las aportaciones de prueba nunca suman al contador. */
function stripeMode(): "test" | "live" {
  const k = process.env.STRIPE_SECRET_KEY ?? "";
  return k.startsWith("sk_live_") || k.startsWith("rk_live_") ? "live" : "test";
}

/**
 * Con claves live, los pagos de patrocinio solo se abren si SPONSORSHIP_PAYMENTS=on (decisión de Andrés,
 * tras revisar condiciones y fiscalidad). Con claves de prueba siempre están abiertos.
 */
export function sponsorshipPaymentsOpen(): boolean {
  if (!process.env.STRIPE_SECRET_KEY) return false;
  return stripeMode() === "test" || process.env.SPONSORSHIP_PAYMENTS === "on";
}

export async function startContribution(input: ContributionInput): Promise<{ redirectUrl: string } | { error: string }> {
  const supa = db();
  if (!supa) return { error: "not_configured" };
  if (!sponsorshipPaymentsOpen()) return { error: "payments_closed" };
  const packages = await listPackages();
  const charge = chargeCents(input, packages);
  if (!charge) return { error: "invalid_amount" };

  const now = new Date().toISOString();
  const reference = newReference();
  const mode = stripeMode();
  const { data: row, error } = await supa
    .from("sp_contributions")
    .insert({
      reference,
      season_id: SEASON,
      package_id: charge.packageId,
      status: "pending_payment",
      mode,
      amount_cents: charge.cents,
      party: input.party,
      name: input.name,
      email: input.email,
      company: input.company,
      tax_id: input.taxId,
      country: input.country,
      display: input.display,
      public_name: input.publicName,
      publish_consent_at: input.display !== "anonymous" && input.publishConsent ? now : null,
      terms_accepted_at: now,
      terms_version: TERMS_VERSION,
      marketing_consent_at: input.marketing ? now : null,
      invoice_status: input.wantsInvoice || input.party === "company" ? "pending" : "not_needed",
      source: input.source ?? null,
      lang: input.lang,
    })
    .select("id, reference")
    .single();
  if (error || !row) {
    console.error("[sponsorship] insert", error);
    return { error: "db_error" };
  }

  const pkg = packages.find((p) => p.id === charge.packageId);
  const label = pkg?.i18n[input.lang]?.name ?? pkg?.i18n.es?.name ?? (input.lang === "en" ? "Custom contribution" : "Aportación libre");
  const s = stripe();
  const tax = await vatRate(s);
  const base = input.lang === "en" ? "/en/sponsorship" : "/patrocinio";
  const session = await s.checkout.sessions.create(
    {
      mode: "payment",
      locale: input.lang === "en" ? "en" : "es",
      currency: "eur",
      customer_email: input.email,
      client_reference_id: reference,
      metadata: { kind: "sponsorship", contribution: reference, season: SEASON },
      payment_intent_data: { metadata: { kind: "sponsorship", contribution: reference }, description: `Objetivo Dakar ${SEASON} · ${label} · ${reference}` },
      line_items: [
        {
          quantity: 1,
          tax_rates: [tax],
          price_data: {
            currency: "eur",
            unit_amount: charge.cents,
            tax_behavior: "inclusive",
            product_data: { name: `Objetivo Dakar ${SEASON} · ${label}`.slice(0, 250), metadata: { kind: "sponsorship", package: charge.packageId ?? "custom" } },
          },
        },
      ],
      success_url: `${absoluteUrl(`${base}/gracias`)}?ref=${reference}`,
      cancel_url: absoluteUrl(`${base}#aportar`),
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
    },
    { idempotencyKey: `sp-${row.id}` },
  );
  await supa.from("sp_contributions").update({ payment_session_id: session.id, updated_at: now }).eq("id", row.id);
  if (!session.url) return { error: "stripe_error" };
  return { redirectUrl: session.url };
}

export type PaidContribution = { reference: string; name: string; email: string; amountCents: number; packageId: string | null; lang: Lang; mode: string; party: string; company: string | null; taxId: string | null; invoiceStatus: string; display: string; publicName: string | null };

/**
 * Pasa a pagado SOLO si estaba pendiente y el importe cobrado coincide con el esperado.
 * Devuelve null si ya estaba procesado (Stripe reintenta) o si algo no cuadra.
 */
export async function markContributionPaid(reference: string, p: { sessionId: string; paymentIntentId: string | null; amountCents: number | null }): Promise<PaidContribution | null> {
  const supa = db();
  if (!supa) return null;
  const { data: c } = await supa.from("sp_contributions").select("*").eq("reference", reference).maybeSingle();
  if (!c) return null;
  if (p.amountCents !== c.amount_cents) {
    console.error("[sponsorship] importe no cuadra", reference, p.amountCents, c.amount_cents);
    await supa.from("sp_contributions").update({ notes: `Importe cobrado ${p.amountCents} ≠ esperado ${c.amount_cents}. Revisar.`, updated_at: new Date().toISOString() }).eq("id", c.id);
    return null;
  }
  const { data: updated } = await supa
    .from("sp_contributions")
    .update({ status: "paid", paid_at: new Date().toISOString(), payment_session_id: p.sessionId, payment_intent_id: p.paymentIntentId, updated_at: new Date().toISOString() })
    .eq("id", c.id)
    .eq("status", "pending_payment")
    .select("*")
    .maybeSingle();
  if (!updated) return null;
  return { reference: updated.reference, name: updated.name, email: updated.email, amountCents: updated.amount_cents, packageId: updated.package_id, lang: updated.lang, mode: updated.mode, party: updated.party, company: updated.company, taxId: updated.tax_id, invoiceStatus: updated.invoice_status, display: updated.display, publicName: updated.public_name };
}

export async function setContributionStatus(by: { reference?: string; paymentIntentId?: string }, status: "payment_failed" | "cancelled" | "refunded" | "disputed", note?: string) {
  const supa = db();
  if (!supa) return;
  let q = supa.from("sp_contributions").update({ status, updated_at: new Date().toISOString(), ...(note ? { notes: note } : {}) });
  q = by.reference ? q.eq("reference", by.reference) : q.eq("payment_intent_id", by.paymentIntentId ?? "-");
  // No pisar un pagado con "cancelado/fallido" (eventos que llegan desordenados).
  if (status === "payment_failed" || status === "cancelled") q = q.eq("status", "pending_payment");
  await q;
}

export async function contributionStatus(reference: string): Promise<string | null> {
  const { data } = (await db()?.from("sp_contributions").select("status").eq("reference", reference).maybeSingle()) ?? { data: null };
  return data?.status ?? null;
}

export async function createRequest(r: { packageId: string | null; kind: "package" | "technical" | "race" | "event" | "custom"; name: string; company: string | null; email: string; phone: string | null; country: string | null; budgetCents: number | null; message: string; lang: Lang; source?: Record<string, string> }) {
  const supa = db();
  if (!supa) return false;
  const { error } = await supa.from("sp_requests").insert({
    season_id: SEASON,
    package_id: r.packageId,
    kind: r.kind,
    name: r.name,
    company: r.company,
    email: r.email,
    phone: r.phone,
    country: r.country,
    budget_cents: r.budgetCents,
    message: r.message,
    lang: r.lang,
    source: r.source ?? null,
    consent_at: new Date().toISOString(),
  });
  if (error) console.error("[sponsorship] request", error);
  return !error;
}
