import type { Locale } from "./config";

/**
 * Nombres cortos de las colecciones de la tienda, en cada idioma (como en tees-4x4.ts y hoodies.ts).
 * Los usan el pie de todas las páginas y el cierre de tienda de los artículos (ShopPick).
 * `by` es la entradilla de la fila de enlaces del cierre de artículo.
 */
export const collectionNames: Record<Locale, { tees: string; hoodies: string; gifts: string; by: string }> = {
  es: { tees: "Camisetas 4x4", hoodies: "Sudaderas", gifts: "Regalos", by: "Por prenda:" },
  en: { tees: "4x4 T-shirts", hoodies: "Hoodies", gifts: "Gifts", by: "Shop by type:" },
  pt: { tees: "T-shirts 4x4", hoodies: "Sweatshirts", gifts: "Presentes", by: "Por peça:" },
  fr: { tees: "T-shirts 4x4", hoodies: "Sweats", gifts: "Cadeaux", by: "Par article :" },
  it: { tees: "Magliette 4x4", hoodies: "Felpe", gifts: "Regali", by: "Per capo:" },
  de: { tees: "4x4 T-Shirts", hoodies: "Hoodies", gifts: "Geschenke", by: "Nach Art:" },
};
