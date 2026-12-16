import { describe, expect, it } from "vitest";
import { queryProducts, relatedProducts, findVariant, cartCatalog, parseShopQuery } from "./catalog";
import { priceCart } from "./cart";
import { demoCatalog } from "@/integrations/commerce/demo-catalog";

describe("catálogo", () => {
  it("filtra por categoría y tipo", () => {
    expect(queryProducts(demoCatalog, { categoria: "sudaderas" }).every((p) => p.category === "sudaderas")).toBe(true);
    expect(queryProducts(demoCatalog, { tipo: "acm" }).every((p) => p.fulfillment === "acm")).toBe(true);
  });
  it("busca por texto en nombre y etiquetas, sin distinguir mayúsculas", () => {
    const r = queryProducts(demoCatalog, { q: "DAKAR" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => [p.name, p.tagline, p.description, ...p.tags].join(" ").toLowerCase().includes("dakar"))).toBe(true);
  });
  it("ordena por precio", () => {
    const r = queryProducts(demoCatalog, { orden: "precio-asc" });
    for (let i = 1; i < r.length; i++) expect(r[i]!.priceCents).toBeGreaterThanOrEqual(r[i - 1]!.priceCents);
  });
  it("lee los filtros de la URL e ignora los que no existen", () => {
    expect(parseShopQuery(new URLSearchParams("categoria=gorras&orden=precio-asc&q=rally"))).toEqual({ q: "rally", categoria: "gorras", tipo: undefined, orden: "precio-asc" });
    expect(parseShopQuery(new URLSearchParams("categoria=zapatos&tipo=toString&orden=x&q="))).toEqual({ q: undefined, categoria: undefined, tipo: undefined, orden: undefined });
  });
  it("slugs y SKUs únicos", () => {
    expect(new Set(demoCatalog.map((p) => p.slug)).size).toBe(demoCatalog.length);
    const skus = demoCatalog.flatMap((p) => p.variants.map((v) => v.sku));
    expect(new Set(skus).size).toBe(skus.length);
  });
  it("relacionados no incluyen el propio producto", () => {
    const p = demoCatalog[0]!;
    expect(relatedProducts(demoCatalog, p).some((x) => x.id === p.id)).toBe(false);
  });
  it("encuentra variante por color y talla", () => {
    const p = demoCatalog.find((x) => x.id === "tee-acm-core")!;
    expect(findVariant(p, "negro", "M")?.id).toBe("tee-acm-core-negro-m");
    expect(findVariant(p, "negro", null)).toBeNull();
  });
  it("el catálogo ligero del carrito da los mismos totales y no lleva textos ni costes", () => {
    const light = cartCatalog(demoCatalog);
    const lines = demoCatalog.flatMap((p) => p.variants.map((v) => ({ productId: p.id, variantId: v.id, qty: 1 })));
    const now = new Date("2026-12-15T12:00:00+01:00");
    expect(priceCart({ lines, coupon: null }, light, undefined, now)).toEqual(priceCart({ lines, coupon: null }, demoCatalog, undefined, now));
    expect(light.every((p) => p.description === "" && p.unitCostCents === null)).toBe(true);
    expect(JSON.stringify(light).length).toBeLessThan(JSON.stringify(demoCatalog).length);
  });
});
