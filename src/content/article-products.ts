/**
 * Qué camisetas enseñar al final de cada artículo o guía, según el tema.
 * Lo primero que coincide gana. Si un producto ya no está en Printful, no sale.
 */
type Rule = { when: (a: { slug: string; category: string; tags: string[]; collection?: string }) => boolean; slugs: string[] };

const rules: Rule[] = [
  { when: (a) => /alonso/.test(a.slug) || a.tags.some((t) => /alonso/i.test(t)), slugs: ["f-alonso-world-champions", "camiseta-dune-king-4x4"] },
  { when: (a) => a.collection === "starlink" || a.tags.includes("starlink"), slugs: ["camiseta-overland-division-4x4", "camiseta-beyond-the-road-4x4"] },
  { when: (a) => a.category === "taller", slugs: ["camiseta-save-the-manuals", "camiseta-club-del-cambio-manual"] },
  { when: (a) => a.category === "overland", slugs: ["camiseta-overland-division-4x4", "camiseta-mas-barro-menos-asfalto"] },
  { when: (a) => a.category === "rally-raid" || a.category === "objetivo-dakar", slugs: ["camiseta-dune-king-4x4", "camiseta-sin-miedo-a-la-arena-4x4"] },
  { when: (a) => a.category === "sim-racing", slugs: ["camiseta-eat-sleep-race-repeat", "camiseta-sin-plomo-98"] },
];

const fallback = ["camiseta-mas-gas-menos-drama", "camiseta-mas-barro-menos-asfalto"];

export function productsForArticle(a: { slug: string; category: string; tags: string[]; collection?: string }): string[] {
  return rules.find((r) => r.when(a))?.slugs ?? fallback;
}
