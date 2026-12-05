import { z } from "zod";

/**
 * Patrocinio: reglas puras (sin base de datos ni Stripe), para poder testearlas.
 * El importe SIEMPRE se calcula aquí en el servidor; lo que mande el navegador no cuenta.
 */

export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

export type SpPackage = {
  id: string;
  seasonId: string;
  position: number;
  priceCents: number | null;
  minCents: number | null;
  directCheckout: boolean;
  physical: boolean;
  slotsTotal: number | null;
  active: boolean;
  i18n: Partial<Record<Lang, { name: string; perk: string }>>;
};

export const MIN_CENTS = 1000; // 10 €
export const MAX_CUSTOM_CENTS = 50_000; // por encima, propuesta comercial (y revisión fiscal)
export const TERMS_VERSION = "2026-12-borrador";

export const contributionInput = z
  .object({
    packageId: z.string().max(40).nullable(),
    customCents: z.number().int().min(MIN_CENTS).max(MAX_CUSTOM_CENTS).nullable(),
    party: z.enum(["person", "company"]),
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().toLowerCase().email().max(200),
    company: z.string().trim().max(160).nullable(),
    taxId: z.string().trim().max(40).nullable(),
    country: z.string().trim().length(2).toUpperCase(),
    wantsInvoice: z.boolean(),
    display: z.enum(["name", "company", "anonymous"]),
    publicName: z.string().trim().max(60).nullable(),
    publishConsent: z.boolean(),
    acceptTerms: z.literal(true),
    marketing: z.boolean(),
    lang: z.enum(["es", "en"]),
    source: z.record(z.string(), z.string().max(200)).optional(),
  })
  .superRefine((v, ctx) => {
    if (!v.packageId && v.customCents == null) ctx.addIssue({ code: "custom", message: "Elige un paquete o un importe", path: ["packageId"] });
    if (v.party === "company" && !v.company) ctx.addIssue({ code: "custom", message: "Falta el nombre de la empresa", path: ["company"] });
    if ((v.party === "company" || v.wantsInvoice) && !v.taxId) ctx.addIssue({ code: "custom", message: "Falta el NIF/CIF o VAT", path: ["taxId"] });
    if (v.display !== "anonymous" && !v.publishConsent) ctx.addIssue({ code: "custom", message: "Para publicar tu nombre necesitamos tu permiso", path: ["publishConsent"] });
    if (v.display === "company" && !v.company) ctx.addIssue({ code: "custom", message: "Falta el nombre de la empresa", path: ["display"] });
  });
export type ContributionInput = z.infer<typeof contributionInput>;

/**
 * Importe que se cobra. Solo paquetes activos con pago directo, o importe libre dentro de límites.
 * Devuelve null si la combinación no se puede pagar en la web (bajo consulta, inactivo, etc.).
 */
export function chargeCents(input: Pick<ContributionInput, "packageId" | "customCents">, packages: SpPackage[]): { cents: number; packageId: string | null } | null {
  if (input.packageId) {
    const p = packages.find((x) => x.id === input.packageId);
    if (!p || !p.active || !p.directCheckout || p.priceCents == null) return null;
    return { cents: p.priceCents, packageId: p.id };
  }
  if (input.customCents == null || !Number.isInteger(input.customCents)) return null;
  if (input.customCents < MIN_CENTS || input.customCents > MAX_CUSTOM_CENTS) return null;
  return { cents: input.customCents, packageId: null };
}

/** Nombre que sale en el muro: nunca el correo, y vacío si es anónimo o no hay permiso. */
export function wallName(c: { display: "name" | "company" | "anonymous"; publicName: string | null; name: string; company: string | null; publishConsent: boolean }): string | null {
  if (c.display === "anonymous" || !c.publishConsent) return null;
  const raw = c.publicName?.trim() || (c.display === "company" ? c.company : c.name.split(/\s+/).slice(0, 2).join(" "));
  return raw ? raw.slice(0, 60) : null;
}

/** Referencia corta y legible: SP-7K2Q9XWM. */
export function newReference(random: () => number = Math.random): string {
  const abc = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let s = "";
  for (let i = 0; i < 8; i++) s += abc[Math.floor(random() * abc.length)];
  return `SP-${s}`;
}

export type Progress = { raisedCents: number; supporters: number; targetCents: number | null; percent: number | null };

/** Solo cuenta lo cobrado de verdad (live o registrado a mano) y pagado; nada de test ni pendientes. */
export function progress(rows: { status: string; mode: string; amountCents: number; kind: string }[], targetCents: number | null, targetPublished: boolean): Progress {
  const ok = rows.filter((r) => r.status === "paid" && r.mode !== "test" && r.kind === "money");
  const raisedCents = ok.reduce((s, r) => s + r.amountCents, 0);
  const target = targetPublished ? targetCents : null;
  return { raisedCents, supporters: ok.length, targetCents: target, percent: target ? Math.min(100, Math.round((raisedCents / target) * 1000) / 10) : null };
}
