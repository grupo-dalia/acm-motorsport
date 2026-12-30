import { describe, expect, it } from "vitest";
import { foreignLocales, href, languagesFor, locales, switchPath } from "./config";
import { GIFT_GROUPS, GIFT_GROUP_ORDER, giftsT } from "./gifts";
import { collectionNames } from "./collections";
import { productCopy } from "@/content/product-copy";
import { pickGiftGroups } from "@/components/shop/pages/gifts-page";
import type { Product } from "@/domain/catalog";

describe("colección Regalos en 6 idiomas", () => {
  it("tiene ruta en cada idioma y cambia de idioma sin perderse", () => {
    expect(href("es", "gifts")).toBe("/tienda/regalos");
    expect(href("de", "gifts")).toBe("/de/shop/gifts");
    expect(languagesFor("gifts")).toMatchObject({ es: "/tienda/regalos", it: "/it/shop/gifts", "x-default": "/en/shop/gifts" });
    expect(switchPath("/tienda/regalos", "pt")).toBe("/pt/shop/gifts");
    expect(switchPath("/fr/shop/gifts", "es")).toBe("/tienda/regalos");
  });
  it("ningún producto se llama como la ruta", () => {
    expect(Object.keys(productCopy)).not.toContain("regalos");
    expect(Object.keys(productCopy)).not.toContain("gifts");
  });
  it("respeta los límites de SEO y lleva la búsqueda en el título", () => {
    const kw = { es: /regalos 4x4/i, en: /4x4 and rally gifts/i, pt: /presentes 4x4/i, fr: /cadeaux 4x4/i, it: /regali 4x4/i, de: /4x4 geschenke/i } as const;
    for (const l of locales) {
      const t = giftsT(l);
      expect(t.seoTitle.length, l).toBeLessThanOrEqual(62);
      expect(t.seoDescription.length, l).toBeLessThanOrEqual(160);
      expect(t.seoTitle, l).toMatch(kw[l]);
      for (const id of GIFT_GROUP_ORDER) expect(t.groups[id].title.length, `${l} ${id}`).toBeGreaterThan(0);
      expect(collectionNames[l].gifts, l).toBeTruthy();
    }
  });
  it("no da precios fuera del español ni enseña códigos", () => {
    for (const l of foreignLocales) expect(JSON.stringify(giftsT(l)), l).not.toMatch(/[€$£]/);
    for (const l of locales) expect(JSON.stringify(giftsT(l)), l).not.toMatch(/CLUB\d/i);
  });
  it("cada producto de los grupos existe en product-copy y no repite", () => {
    const all = Object.values(GIFT_GROUPS).flat();
    for (const s of all) expect(productCopy, s).toHaveProperty(s);
    expect(new Set(all).size).toBe(all.length);
  });
  it("solo enseña productos reales, en el orden de cada grupo, y quita grupos vacíos", () => {
    const p = (slug: string, extra: Partial<Product> = {}) => ({ id: slug, slug, category: "camisetas", featured: false, fulfillment: "printful", ...extra }) as Product;
    const out = pickGiftGroups([p("camiseta-overland-division-4x4"), p("camiseta-mas-barro-menos-asfalto"), p("camiseta-dune-king-4x4", { demo: true })]);
    expect(out.map((g) => g.id)).toEqual(["offroad"]);
    expect(out[0]?.products.map((x) => x.slug)).toEqual(["camiseta-mas-barro-menos-asfalto", "camiseta-overland-division-4x4"]);
  });
});
