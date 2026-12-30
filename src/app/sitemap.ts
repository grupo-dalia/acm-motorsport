import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { jobPath } from "@/content/manual-types";
import { catalog } from "@/integrations/commerce";
import { getArticles } from "@/lib/news";
import { foreignLocales, href } from "@/i18n/config";
import { nivaManual, pajeroManual, pajeroManualEn } from "@/content/manual-defs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = ["/", "/motorsport", "/objetivo-dakar", "/workshop", "/sim-racing", "/guias", "/guias/manual-pajero-iii", "/guias/manual-lada-niva", "/noticias", "/starlink", "/juego", "/tienda", "/tienda/recambios", "/tienda/camisetas-4x4", "/tienda/sudaderas", "/tienda/regalos", "/descuentos", "/navidad", "/tarjeta-regalo", "/patrocinio", "/en/sponsorship", "/contacto", "/en/manuals", "/en/manuals/mitsubishi-pajero-4d56", ...foreignLocales.flatMap((l) => [href(l, "home"), href(l, "shop"), href(l, "news"), href(l, "giftCard"), href(l, "starlink"), href(l, "game"), href(l, "tees4x4"), href(l, "hoodies"), href(l, "gifts")])].map((p) => ({
    url: absoluteUrl(p),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  // Los productos demo no se incluyen: solo productos reales a la venta.
  const products = (await catalog.listProducts())
    .filter((p) => !p.demo)
    .flatMap((p) => [`/tienda/${p.slug}`, ...foreignLocales.map((l) => href(l, "shop", `/${p.slug}`))].map((path) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })));
  const news = (await getArticles())
    .filter((a) => !a.draft)
    .map((a) => ({ url: absoluteUrl(`/noticias/${a.slug}`), lastModified: a.updated ?? a.date, changeFrequency: "monthly" as const, priority: 0.7 }));
  const newsEn = (await Promise.all(foreignLocales.map((l) => getArticles(l)))).flat()
    .filter((a) => !a.draft)
    .map((a) => ({ url: absoluteUrl(href(a.locale, "news", `/${a.slug}`)), lastModified: a.updated ?? a.date, changeFrequency: "monthly" as const, priority: 0.7 }));
  const manualJobs = [pajeroManual, nivaManual, pajeroManualEn].flatMap((m) =>
    m.systems.flatMap((s) => s.parts.map((p) => ({ url: absoluteUrl(jobPath(m.vehicle, p.id)), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 }))),
  );
  return [...staticRoutes, ...manualJobs, ...news, ...newsEn, ...products];
}
