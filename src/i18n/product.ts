import type { Product } from "@/domain/catalog";
import type { Locale } from "./config";
import { productCopyEn, type LocalizedProductCopy } from "@/content/product-copy.en";

const copies: Partial<Record<Locale, Record<string, LocalizedProductCopy>>> = { en: productCopyEn };

/** Palabras del nombre en Printful que se traducen cuando el producto no tiene texto propio. */
const nameWords: Partial<Record<Locale, [RegExp, string][]>> = {
  en: [[/^Camiseta (.+)$/i, "$1 T-shirt"], [/^Sudadera (.+)$/i, "$1 Hoodie"], [/^Gorra (.+)$/i, "$1 Cap"], [/^Pegatinas? (.+)$/i, "$1 Sticker"], [/^Taza (.+)$/i, "$1 Mug"]],
};

const madeToOrder: Partial<Record<Locale, { line: string; detail: string }>> = {
  en: { line: "Made to order when you buy, so nothing sits in a warehouse.", detail: "Made to order after payment" },
};

export function localizedName(locale: Locale, slug: string, name: string): string {
  if (locale === "es") return name;
  const copy = copies[locale]?.[slug];
  if (copy) return copy.name;
  for (const [re, rep] of nameWords[locale] ?? []) if (re.test(name)) return name.replace(re, rep);
  return name;
}

/** El producto con sus textos en el idioma pedido (precios, variantes y fotos no cambian). */
export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "es") return product;
  const copy = copies[locale]?.[product.slug];
  const mto = madeToOrder[locale];
  const pod = product.fulfillment === "pod";
  const name = localizedName(locale, product.slug, product.name);
  return {
    ...product,
    name,
    tagline: copy?.tagline ?? "",
    description: copy ? `${copy.description}${pod && mto ? ` ${mto.line}` : ""}` : `${name}.${pod && mto ? ` ${mto.line}` : ""}`,
    details: [...(copy?.details ?? []), ...(pod && mto ? [mto.detail] : [])],
  };
}
