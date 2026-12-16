/**
 * Modelo de catálogo independiente del proveedor.
 * Printful, stock propio o afiliados se mapean a este modelo mediante adaptadores.
 * Importes SIEMPRE en céntimos, IVA incluido (venta B2C en España).
 */

export type CategorySlug = "camisetas" | "sudaderas" | "gorras" | "accesorios" | "pegatinas" | "colecciones";

export const categories: { slug: CategorySlug; name: string; description: string }[] = [
  { slug: "camisetas", name: "Camisetas", description: "Algodón orgánico y cortes de equipo." },
  { slug: "sudaderas", name: "Sudaderas", description: "Para el frío de parque cerrado." },
  { slug: "gorras", name: "Gorras", description: "Bordadas, de las que aguantan polvo." },
  { slug: "accesorios", name: "Accesorios", description: "Para el taller y la carretera." },
  { slug: "pegatinas", name: "Pegatinas", description: "Vinilo exterior para coche, casco o caja de herramientas." },
  { slug: "colecciones", name: "Colecciones especiales", description: "Ediciones ligadas a momentos del proyecto." },
];

/**
 * Quién vende y quién fabrica:
 *  - acm:       stock propio, lo envía ACM.
 *  - pod:       bajo demanda (Printful). Se fabrica tras el pago.
 *  - affiliate: producto de terceros. Enlace externo; ACM puede recibir comisión.
 */
export type FulfillmentType = "acm" | "pod" | "affiliate";

export const fulfillmentLabels: Record<FulfillmentType, { short: string; long: string }> = {
  acm: { short: "Vendido por ACM", long: "Stock propio. Lo preparamos y enviamos nosotros." },
  pod: { short: "Bajo demanda", long: "Se imprime para ti cuando haces el pedido." },
  affiliate: { short: "Afiliación", long: "Producto de un tercero. Si compras desde nuestro enlace podemos recibir una comisión, sin coste extra para ti." },
};

export type Availability = "in_stock" | "made_to_order" | "external" | "unavailable";

export type ColorOption = { id: string; name: string; hex: string };

export type ProductArtKind = "tee" | "hoodie" | "cap" | "sticker" | "mug" | "keyring" | "beanie" | "device";
export type ProductPrint = "acm" | "dakar" | "stripe" | "workshop" | "sim" | "roadbook";

export type Variant = {
  id: string;
  sku: string;
  colorId: string;
  size: string | null;
  priceCents: number;
  /** Precio antes de la rebaja (tachado). null sin campaña. */
  compareAtCents?: number | null;
  available: boolean;
  /** ID de variante en el proveedor (Printful sync_variant_id). null en demo. */
  providerVariantId: string | null;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  details: string[];
  category: CategorySlug;
  collection: string | null;
  fulfillment: FulfillmentType;
  availability: Availability;
  priceCents: number;
  /** Precio antes de la rebaja de la variante más barata (tachado). null sin campaña. */
  compareAtCents?: number | null;
  /** Etiqueta de la campaña activa ("Black Friday −20 %"). */
  saleLabel?: string | null;
  /** Coste estimado de fabricación por unidad (para márgenes en admin). Nunca se expone en la ficha. */
  unitCostCents: number | null;
  vatRate: number;
  art: { kind: ProductArtKind; print: ProductPrint };
  colors: ColorOption[];
  sizes: string[] | null;
  variants: Variant[];
  featured: boolean;
  tags: string[];
  affiliate: { partner: string; url: string | null; disclosure: string } | null;
  /** true = producto de demostración, no está a la venta. */
  demo: boolean;
  /** Fotos reales por color (maquetas de Printful). Sin fotos se dibuja la ilustración de `art`. */
  images?: Record<string, string[]> | null;
};

export function buildVariants(p: Pick<Product, "id" | "colors" | "sizes" | "priceCents">, unavailable: string[] = []): Variant[] {
  const sizes = p.sizes ?? [null];
  return p.colors.flatMap((c) =>
    sizes.map((s) => {
      const id = [p.id, c.id, s].filter(Boolean).join("-").toLowerCase();
      return {
        id,
        sku: `ACM-${id.toUpperCase()}`,
        colorId: c.id,
        size: s,
        priceCents: p.priceCents,
        available: !unavailable.includes(id),
        providerVariantId: null,
      };
    }),
  );
}

export function findVariant(product: Product, colorId: string, size: string | null) {
  return product.variants.find((v) => v.colorId === colorId && v.size === size) ?? null;
}

export type ShopQuery = {
  q?: string;
  categoria?: CategorySlug;
  tipo?: FulfillmentType;
  orden?: "destacados" | "precio-asc" | "precio-desc" | "nombre";
};

/** Filtros de la tienda a partir de la URL; lo que no se reconoce se ignora. */
export function parseShopQuery(params: URLSearchParams): ShopQuery {
  const cat = params.get("categoria");
  const tipo = params.get("tipo");
  const orden = params.get("orden");
  return {
    q: params.get("q")?.slice(0, 80) || undefined,
    categoria: categories.find((c) => c.slug === cat)?.slug,
    tipo: tipo && Object.hasOwn(fulfillmentLabels, tipo) ? (tipo as FulfillmentType) : undefined,
    orden: (["destacados", "precio-asc", "precio-desc", "nombre"] as const).find((o) => o === orden),
  };
}

/** Lo que necesita el buscador de la tienda: así el navegador no recibe el producto entero. */
export type QueryableProduct = Pick<Product, "name" | "tagline" | "description" | "tags" | "category" | "fulfillment" | "priceCents" | "featured">;

/** Búsqueda y filtros puros: se usan en el navegador (ShopBrowser) y en tests. */
export function queryProducts<T extends QueryableProduct>(products: T[], query: ShopQuery): T[] {
  const q = query.q?.trim().toLowerCase();
  let list = products.filter((p) => {
    if (query.categoria && p.category !== query.categoria) return false;
    if (query.tipo && p.fulfillment !== query.tipo) return false;
    if (q) {
      const hay = [p.name, p.tagline, p.description, ...p.tags].join(" ").toLowerCase();
      if (!q.split(/\s+/).every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  switch (query.orden) {
    case "precio-asc":
      list = [...list].sort((a, b) => a.priceCents - b.priceCents);
      break;
    case "precio-desc":
      list = [...list].sort((a, b) => b.priceCents - a.priceCents);
      break;
    case "nombre":
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, "es"));
      break;
    default:
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return list;
}

/**
 * Recomendaciones de la ficha. `pinned`: slugs que van siempre los primeros (si no son el producto actual),
 * p. ej. la camiseta destacada de la portada.
 */
export function relatedProducts(products: Product[], product: Product, limit = 4, pinned: string[] = []) {
  const first = pinned.map((slug) => products.find((p) => p.slug === slug && p.id !== product.id)).filter((p): p is Product => Boolean(p));
  const rest = products
    .filter((p) => p.id !== product.id && !first.includes(p) && p.fulfillment !== "affiliate")
    .map((p) => ({
      p,
      score: (p.category === product.category ? 2 : 0) + (p.collection && p.collection === product.collection ? 3 : 0) + p.tags.filter((t) => product.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
  return [...first, ...rest].slice(0, limit);
}

/**
 * El catálogo que viaja al navegador en cada página (solo para el carrito): nombre, precio, variantes y la primera
 * foto de cada color. Sin descripciones, etiquetas ni costes, que pesaban en todas las páginas y ahí no se usan.
 */
export function cartCatalog(products: Product[]): Product[] {
  return products.map((p) => ({
    ...p,
    tagline: "",
    description: "",
    details: [],
    tags: [],
    sizes: null,
    unitCostCents: null,
    images: p.images ? Object.fromEntries(Object.entries(p.images).map(([color, urls]) => [color, urls.slice(0, 1)])) : p.images,
    variants: p.variants.map(({ id, sku, colorId, size, priceCents, available }) => ({ id, sku, colorId, size, priceCents, available, providerVariantId: null })),
  }));
}
