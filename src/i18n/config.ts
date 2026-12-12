/**
 * Idiomas de la web. El español vive en la raíz (/tienda); el resto, con prefijo (/en/shop, /pt/shop…).
 * Para añadir un idioma: súmalo a `locales`, a `localeNames`, y crea sus textos en los diccionarios
 * (src/i18n/shop.ts) y en las traducciones de producto (src/content/product-copy.<idioma>.ts).
 */
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const foreignLocales = locales.filter((l) => l !== defaultLocale) as Exclude<Locale, "es">[];

export const localeNames: Record<Locale, string> = { es: "Español", en: "English" };
/** Para openGraph (og:locale). */
export const ogLocale: Record<Locale, string> = { es: "es_ES", en: "en_US" };

export function isLocale(v: string | undefined): v is Locale {
  return !!v && (locales as readonly string[]).includes(v);
}

export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split("/")[1];
  return isLocale(seg) && seg !== defaultLocale ? seg : defaultLocale;
}

/** Rutas con traducción. `es` es la ruta española; `x` el segmento común para los demás idiomas. */
const routes = {
  home: { es: "/", x: "" },
  shop: { es: "/tienda", x: "/shop" },
  cart: { es: "/carrito", x: "/cart" },
  checkout: { es: "/checkout", x: "/checkout" },
  success: { es: "/checkout/exito", x: "/checkout/success" },
  sponsorship: { es: "/patrocinio", x: "/sponsorship" },
} as const;
export type RouteKey = keyof typeof routes;

/** Ruta de una página en un idioma. `rest` se añade tal cual (p. ej. el slug del producto). */
export function href(locale: Locale, key: RouteKey, rest = ""): string {
  const r = routes[key];
  if (locale === defaultLocale) return key === "home" ? rest || "/" : `${r.es}${rest}`;
  return `/${locale}${r.x}${rest}`;
}

/** Las versiones de una ruta en todos los idiomas, para hreflang. */
export function languagesFor(key: RouteKey, rest = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = href(l, key, rest);
  out["x-default"] = href("en", key, rest);
  return out;
}

/** La misma página en otro idioma (para el selector). Si no hay equivalente, la portada de ese idioma. */
export function switchPath(pathname: string, to: Locale): string {
  const from = localeFromPath(pathname);
  const bare = from === defaultLocale ? pathname : pathname.slice(from.length + 1) || "/";
  // Ordenadas de más larga a más corta para que /checkout/exito gane a /checkout.
  const entries = (Object.keys(routes) as RouteKey[]).filter((k) => k !== "home").sort((a, b) => routes[b].es.length - routes[a].es.length);
  for (const k of entries) {
    const base: string = from === defaultLocale ? routes[k].es : routes[k].x;
    if (bare === base || bare.startsWith(`${base}/`)) return href(to, k, bare.slice(base.length));
  }
  return href(to, "home");
}
