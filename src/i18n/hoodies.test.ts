import { describe, expect, it } from "vitest";
import { foreignLocales, href, languagesFor, locales, switchPath } from "./config";
import { hoodiesT } from "./hoodies";
import { productCopy } from "@/content/product-copy";
import { pickHoodies } from "@/components/shop/pages/hoodies-page";
import type { Product } from "@/domain/catalog";

describe("colección Sudaderas en 6 idiomas", () => {
  it("tiene ruta en cada idioma y cambia de idioma sin perderse", () => {
    expect(href("es", "hoodies")).toBe("/tienda/sudaderas");
    expect(href("pt", "hoodies")).toBe("/pt/shop/hoodies");
    expect(languagesFor("hoodies")).toMatchObject({ es: "/tienda/sudaderas", de: "/de/shop/hoodies", "x-default": "/en/shop/hoodies" });
    expect(switchPath("/tienda/sudaderas", "fr")).toBe("/fr/shop/hoodies");
    expect(switchPath("/it/shop/hoodies", "es")).toBe("/tienda/sudaderas");
  });
  it("ningún producto se llama como la ruta", () => {
    expect(Object.keys(productCopy)).not.toContain("sudaderas");
    expect(Object.keys(productCopy)).not.toContain("hoodies");
  });
  it("respeta los límites de SEO y lleva la búsqueda en el título", () => {
    const kw = { es: /sudaderas 4x4/i, en: /4x4 and motorsport hoodies/i, pt: /sweatshirts 4x4/i, fr: /sweats 4x4/i, it: /felpe 4x4/i, de: /4x4 hoodies/i } as const;
    for (const l of locales) {
      const t = hoodiesT(l);
      expect(t.seoTitle.length, l).toBeLessThanOrEqual(62);
      expect(t.seoDescription.length, l).toBeLessThanOrEqual(160);
      expect(t.seoTitle, l).toMatch(kw[l]);
    }
  });
  it("no da precios de envío fuera del español", () => {
    for (const l of foreignLocales) expect(JSON.stringify(hoodiesT(l)), l).not.toMatch(/[€$£]/);
  });
  it("los diseños que nombra existen en sudadera y en camiseta", () => {
    for (const d of ["club-del-cambio-manual", "overland-division-4x4", "rey-del-barro-4x4", "racing-culture-acm", "gasolina-en-las-venas"]) {
      expect(productCopy, d).toHaveProperty(`sudadera-${d}`);
      expect(productCopy, d).toHaveProperty(`camiseta-${d}`);
    }
  });
  it("solo coge sudaderas reales y pone primero las de todoterreno", () => {
    const p = (slug: string, extra: Partial<Product> = {}) => ({ id: slug, slug, category: "sudaderas", featured: false, fulfillment: "printful", ...extra }) as Product;
    const out = pickHoodies([p("sudadera-racing-culture-acm"), p("sudadera-rey-del-barro-4x4"), p("camiseta-x", { category: "camisetas" }), p("sudadera-demo", { demo: true })]);
    expect(out.map((x) => x.slug)).toEqual(["sudadera-rey-del-barro-4x4", "sudadera-racing-culture-acm"]);
  });
});

describe("formulario del club en 6 idiomas", () => {
  it("tiene todos los textos y nunca enseña un código de descuento", async () => {
    const { newsletterT } = await import("./newsletter");
    for (const l of locales) {
      const t = newsletterT(l);
      for (const v of [t.placeholder, t.cta, t.privacy, ...Object.values(t.msg)]) expect(v.length, l).toBeGreaterThan(0);
      expect(JSON.stringify(t), l).not.toMatch(/CLUB\\d/i);
    }
    for (const l of foreignLocales) expect(newsletterT(l).placeholder, l).not.toBe(newsletterT("es").placeholder);
  });
});
