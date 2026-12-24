import { afterEach, describe, expect, it, vi } from "vitest";
import { campaignShareMetadata, productLd } from "./seo";
import type { Product } from "@/domain/catalog";

const product = (over: Partial<Product> = {}): Product =>
  ({
    id: "p1", slug: "camiseta", name: "Camiseta", tagline: "", description: "Camiseta ACM", details: [], category: "ropa", collection: null,
    fulfillment: "pod", availability: "available", priceCents: 2995, unitCostCents: null, vatRate: 21,
    art: { kind: "tee", print: "logo" }, colors: [], sizes: null, featured: false, tags: [], affiliate: null, demo: false,
    variants: [{ id: "v1", sku: "ACM-V1", colorId: "navy", size: "M", priceCents: 2995, available: true, providerVariantId: "1" }],
    ...over,
  }) as unknown as Product;

describe("productLd", () => {
  it("incluye las fotos y la oferta cuando hay imágenes reales", () => {
    const ld = productLd(product({ images: { navy: ["https://files.cdn.printful.com/a.png", "https://files.cdn.printful.com/a.png"] } })) as Record<string, unknown>;
    expect(ld.image).toEqual(["https://files.cdn.printful.com/a.png"]);
    expect(ld.offers).toBeDefined();
  });
  it("sin foto no emite oferta (evita fichas de comerciante sin imagen)", () => {
    const ld = productLd(product({ images: null })) as Record<string, unknown>;
    expect(ld.image).toBeUndefined();
    expect(ld.offers).toBeUndefined();
  });
});

describe("campaignShareMetadata", () => {
  const base = { title: "Tienda", description: "Camisetas.", url: "https://acmmotorsport.com/pt/shop" };
  afterEach(() => vi.useRealTimers());
  it("durante el Dakar usa la imagen de la campaña en el idioma de la página", () => {
    vi.useFakeTimers({ now: new Date("2027-01-12T12:00:00+01:00") });
    const pt = campaignShareMetadata(base, "pt");
    expect(JSON.stringify(pt?.openGraph)).toContain("/og/dakar?lang=pt");
    expect(JSON.stringify(pt?.openGraph)).toContain("pt_PT");
    expect(JSON.stringify(campaignShareMetadata(base, "es")?.openGraph)).toContain('"/og/dakar"');
  });
  it("fuera de campaña, los otros idiomas se quedan con su vista previa normal", () => {
    vi.useFakeTimers({ now: new Date("2027-01-30T12:00:00+01:00") });
    expect(campaignShareMetadata(base, "de")).toBeNull();
  });
});
