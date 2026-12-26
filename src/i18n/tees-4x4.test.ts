import { describe, expect, it } from "vitest";
import { foreignLocales, href, languagesFor, locales, switchPath } from "./config";
import { TEES_4X4_SLUG, tees4x4T } from "./tees-4x4";
import { productCopy } from "@/content/product-copy";

describe("colección Camisetas 4x4 en 6 idiomas", () => {
  it("tiene ruta en cada idioma y cambia de idioma sin perderse", () => {
    expect(href("es", "tees4x4")).toBe("/tienda/camisetas-4x4");
    expect(href("de", "tees4x4")).toBe("/de/shop/4x4-t-shirts");
    expect(languagesFor("tees4x4")).toMatchObject({ es: "/tienda/camisetas-4x4", it: "/it/shop/4x4-t-shirts", "x-default": "/en/shop/4x4-t-shirts" });
    expect(switchPath("/tienda/camisetas-4x4", "pt")).toBe("/pt/shop/4x4-t-shirts");
    expect(switchPath("/fr/shop/4x4-t-shirts", "es")).toBe("/tienda/camisetas-4x4");
    // Las fichas de producto siguen funcionando igual.
    expect(switchPath("/tienda/camiseta-dune-king-4x4", "en")).toBe("/en/shop/camiseta-dune-king-4x4");
  });
  it("respeta los límites de SEO y lleva la búsqueda en el título", () => {
    const kw = { es: /camisetas 4x4/i, en: /4x4 t-shirts/i, pt: /t-shirts 4x4/i, fr: /t-shirts 4x4/i, it: /magliette 4x4/i, de: /4x4 t-shirts/i } as const;
    for (const l of locales) {
      const t = tees4x4T(l);
      expect(t.seoTitle.length, l).toBeLessThanOrEqual(62);
      expect(t.seoDescription.length, l).toBeLessThanOrEqual(160);
      expect(t.seoTitle, l).toMatch(kw[l]);
    }
  });
  it("no da precios de envío fuera del español", () => {
    for (const l of foreignLocales) expect(JSON.stringify(tees4x4T(l)), l).not.toMatch(/[€$£]/);
  });
  it("recoge varias camisetas reales del catálogo", () => {
    const slugs = Object.keys(productCopy).filter((s) => s.startsWith("camiseta-") && TEES_4X4_SLUG.test(s));
    expect(slugs.length).toBeGreaterThanOrEqual(8);
    expect(slugs).toContain("camiseta-ficha-tecnica-4x4");
  });
});
