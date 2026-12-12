"use client";

import { usePathname } from "next/navigation";
import { localeFromPath, type Locale } from "./config";

/** Idioma de la página actual, sacado de la ruta (/en/... → "en"). */
export function useLocale(): Locale {
  return localeFromPath(usePathname() ?? "/");
}
