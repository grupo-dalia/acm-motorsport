import { applyPricing, announcement, announcementHref, reyesDaysLeft, secondsUntilPricingChange } from "@/content/pricing";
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
