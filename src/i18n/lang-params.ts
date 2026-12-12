import { notFound } from "next/navigation";
import type { Locale } from "./config";

/** Idiomas servidos por las rutas /[lang]/… (el inglés tiene carpeta propia en /en). */
export const dynamicLocales = ["pt", "fr", "it", "de"] as const;
export type DynamicLocale = (typeof dynamicLocales)[number];
export type LangParams = Promise<{ lang: string }>;

export function langStaticParams() {
  return dynamicLocales.map((lang) => ({ lang }));
}

export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!(dynamicLocales as readonly string[]).includes(lang)) notFound();
  return lang as DynamicLocale;
}
