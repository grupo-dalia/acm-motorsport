import { campaigns, shippingPromos } from "@/content/pricing";

/**
 * IndexNow: avisa a Bing (y con él a DuckDuckGo, Ecosia, Yahoo y el buscador de ChatGPT), Yandex, Seznam y Naver
 * de las páginas nuevas o cambiadas, para que no esperen a pasar solos. Google no lo usa: para él está el sitemap.
 * La clave no es secreta: se publica en /<clave>.txt para demostrar que el dominio es nuestro.
 */
export const INDEXNOW_KEY = "1b2a948b240853c06977bf2d177ce510";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
/** Tras los 12 días caída (14-26/12/2026), se manda la web entera unos días; después, solo lo nuevo. */
export const FULL_RESUBMIT_UNTIL = "2026-12-31T23:59:59+01:00";
const DAY = 86_400_000;

type Dated = { url: string; date: Date; updated?: Date };

/**
 * Qué URLs avisar hoy (el cron pasa una vez al día):
 * - hasta FULL_RESUBMIT_UNTIL, todas las del sitemap;
 * - después, los artículos publicados o actualizados en los últimos 3 días y, si en las últimas 24 h ha empezado o
 *   terminado una campaña o un envío gratis, las páginas que enseñan precios (portada, tienda y colecciones).
 */
export function urlsToSubmit({ now, all, articles, pricePages }: { now: Date; all: string[]; articles: Dated[]; pricePages: string[] }): string[] {
  if (now <= new Date(FULL_RESUBMIT_UNTIL)) return [...new Set(all)].slice(0, 10_000);
  const t = now.getTime();
  const fresh = articles.filter((a) => t - (a.updated ?? a.date).getTime() <= 3 * DAY && (a.updated ?? a.date).getTime() <= t).map((a) => a.url);
  const edges = [...campaigns, ...shippingPromos].flatMap((c) => [Date.parse(c.from), Date.parse(c.to) + 1000]);
  const pricing = edges.some((e) => e <= t && t - e < DAY) ? pricePages : [];
  return [...new Set([...fresh, ...pricing])].slice(0, 10_000);
}

export function indexNowBody(siteUrl: string, urlList: string[]) {
  const host = new URL(siteUrl).host;
  return { host, key: INDEXNOW_KEY, keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`, urlList: urlList.filter((u) => new URL(u).host === host) };
}
