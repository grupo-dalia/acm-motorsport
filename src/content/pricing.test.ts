import { applyPricing, announcement, announcementHref, announcementShort, campaignBannerIntl, campaignBannerIntlShort, campaignPick, campaigns, reyesDaysLeft, secondsUntilPricingChange } from "@/content/pricing";
import { test, expect } from "vitest";
test("pricing", () => {
  const bf = new Date("2026-11-25T12:00:00+01:00");
  expect(applyPricing("camisetas", 1038, bf)).toEqual({ priceCents: 1995, compareAtCents: 2495 });
  expect(applyPricing("camisetas", 2995, new Date("2026-12-05T12:00:00+01:00"))).toEqual({ priceCents: 2995, compareAtCents: null });
  expect(applyPricing("sudaderas", 3250, new Date("2026-12-05"))).toEqual({ priceCents: 4495, compareAtCents: null });
  expect(announcement(new Date("2026-12-05T12:00:00+01:00"))).toMatch(/6 de diciembre/);
  expect(announcement(new Date("2026-12-07T12:00:00+01:00"))).toMatch(/16 de diciembre.*Reyes/);
  expect(announcement(new Date("2026-12-12T12:00:00+01:00"))).toMatch(/Quedan 5 días.*Reyes/);
  expect(announcement(new Date("2026-12-16T09:00:00+01:00"))).toMatch(/Último día/);
  expect(reyesDaysLeft(new Date("2026-12-15T23:00:00+01:00"))).toBe(2);
  expect(reyesDaysLeft(new Date("2026-12-17T00:30:00+01:00"))).toBe(0);
  expect(announcement(new Date("2026-12-20T12:00:00+01:00"))).toMatch(/tarjeta regalo.*envío gratis/);
  expect(announcementHref(new Date("2026-12-20T12:00:00+01:00"))).toBe("/tarjeta-regalo");
  expect(announcementHref(new Date("2026-12-10T12:00:00+01:00"))).toBe("/tienda");
  expect(announcement(new Date("2026-12-20T12:00:00+01:00"))).not.toMatch(/6 de enero/);
  expect(announcement(new Date("2027-01-01T10:00:00+01:00"))).toMatch(/tarjeta regalo.*envío gratis solo hasta el 6 de enero/);
  expect(announcement(new Date("2027-01-06T22:00:00+01:00"))).toMatch(/envío gratis solo hasta el 6 de enero/);
  expect(announcement(new Date("2027-01-08"))).toBeNull();
  // Reyes −10 % (14-16/12): rebaja sin bajar de lo que había, cuenta atrás en la barra y fin exacto el 16 a medianoche.
  const reyes = new Date("2026-12-15T12:00:00+01:00");
  expect(applyPricing("camisetas", 2495, reyes)).toEqual({ priceCents: 2195, compareAtCents: 2495 });
  expect(announcement(reyes)).toMatch(/−10 %.*quedan 2 días/);
  expect(announcementHref(reyes)).toBe("/tienda");
  expect(applyPricing("camisetas", 2495, new Date("2026-12-17T00:01:00+01:00"))).toEqual({ priceCents: 2495, compareAtCents: null });
});

test("la caché de las páginas nunca pasa de un cambio de precio o de plazo", () => {
  const h6 = 6 * 3600;
  expect(secondsUntilPricingChange(h6, new Date("2026-12-15T12:00:00+01:00"))).toBe(h6);
  // Acaba la rebaja de Reyes el 16 a medianoche: a las 23:00 solo se guarda una hora.
  const almost = new Date("2026-12-16T23:00:00+01:00");
  const s = secondsUntilPricingChange(h6, almost);
  expect(s).toBe(3600);
  expect(applyPricing("camisetas", 2495, new Date(almost.getTime() + s * 1000)).compareAtCents).toBeNull();
  // Empieza una campaña dentro de 10 minutos.
  expect(secondsUntilPricingChange(h6, new Date("2026-12-13T23:50:00+01:00"))).toBe(600);
  expect(secondsUntilPricingChange(h6, new Date("2027-03-01T12:00:00+01:00"))).toBe(h6);
});

test("Dakar 2027: −10 % del 9 al 23 de enero, con barra en los 6 idiomas", () => {
  const dakar = new Date("2027-01-15T12:00:00+01:00");
  expect(applyPricing("camisetas", 2495, dakar)).toEqual({ priceCents: 2195, compareAtCents: 2495 });
  expect(announcement(dakar)).toMatch(/Dakar 2027.*23 de enero/);
  expect(announcementHref(dakar)).toBe("/tienda");
  for (const l of ["en", "pt", "fr", "it", "de"]) expect(campaignBannerIntl(l, dakar)).toMatch(/Dakar 2027.*23/);
  expect(campaignBannerIntl("es", dakar)).toBeNull();
  expect(campaignBannerIntl("pt", new Date("2027-01-08T23:59:00+01:00"))).toBeNull();
  expect(applyPricing("camisetas", 2495, new Date("2027-01-24T00:00:01+01:00")).compareAtCents).toBeNull();
});

test("reglas de campañas: como mucho −15 %, nunca dos a la vez y como mucho 2 al mes", () => {
  // El Black Friday (−20 %) es de antes de la regla; desde diciembre, −15 % como mucho.
  for (const c of campaigns.filter((x) => x.from >= "2026-12")) expect(c.percent).toBeLessThanOrEqual(15);
  const sorted = [...campaigns].sort((a, b) => Date.parse(a.from) - Date.parse(b.from));
  for (let i = 1; i < sorted.length; i++) expect(Date.parse(sorted[i]!.from)).toBeGreaterThan(Date.parse(sorted[i - 1]!.to));
  const perMonth = new Map<string, number>();
  for (const c of campaigns) perMonth.set(c.from.slice(0, 7), (perMonth.get(c.from.slice(0, 7)) ?? 0) + 1);
  for (const n of perMonth.values()) expect(n).toBeLessThanOrEqual(2);
});

test("cierre de artículos con la campaña del Dakar, en los 6 idiomas y solo mientras dure", () => {
  const during = new Date("2027-01-12T12:00:00+01:00");
  for (const l of ["es", "en", "pt", "fr", "it", "de"]) {
    const p = campaignPick(l, during);
    expect(p, l).not.toBeNull();
    expect(`${p!.kicker} ${p!.title}`).toMatch(/10/);
    expect(p!.text).toMatch(/23/);
    // El envío gratis es solo de España y la campaña no lo trae: que no lo prometa en ningún idioma.
    expect(`${p!.title} ${p!.text}`).not.toMatch(/gratis|free|gratuit|kostenlos/i);
  }
  expect(campaignPick("es", new Date("2026-12-29T12:00:00+01:00"))).toBeNull();
  expect(campaignPick("de", new Date("2027-01-24T00:00:01+01:00"))).toBeNull();
});

test("la barra de móvil cabe en una línea (≤ 44 caracteres) en el tramo de Reyes y durante el Dakar, en los 6 idiomas", () => {
  const days = ["2026-12-20T12:00:00+01:00", "2027-01-02T10:00:00+01:00", "2027-01-06T22:00:00+01:00", "2027-01-09T10:00:00+01:00", "2027-01-23T20:00:00+01:00"].map((d) => new Date(d));
  for (const d of days) {
    const short = announcementShort(d);
    expect(short).toBeTruthy();
    expect(short!.length).toBeLessThanOrEqual(44);
  }
  expect(announcementShort(new Date("2027-01-02T10:00:00+01:00"))).toMatch(/envío gratis hasta el 6/);
  expect(announcementShort(new Date("2026-12-20T12:00:00+01:00"))).toMatch(/tarjeta regalo/);
  expect(announcementShort(new Date("2027-01-12T10:00:00+01:00"))).toMatch(/Dakar.*−10 %.*23 de enero/);
  for (const l of ["en", "pt", "fr", "it", "de"]) {
    const short = campaignBannerIntlShort(l, new Date("2027-01-12T10:00:00+01:00"));
    expect(short).toBeTruthy();
    expect(short!.length).toBeLessThanOrEqual(44);
  }
  expect(campaignBannerIntlShort("en", new Date("2027-01-02T10:00:00+01:00"))).toBeNull();
  expect(announcementShort(new Date("2027-01-08"))).toBeNull();
});
