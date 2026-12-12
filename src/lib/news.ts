import "server-only";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import { href, locales, type Locale } from "@/i18n/config";

/**
 * Noticias y guías en Markdown (carpeta /content/news). Cada archivo = un artículo.
 * Dentro del texto se pueden insertar bloques:
 *   {{video:ID_DE_YOUTUBE}}   {{affiliate:starlink}}   {{product:slug-del-producto}}
 */
const DIR = join(process.cwd(), "content/news");

import { newsCategories } from "./news-categories";
export { newsCategories };

const schema = z.object({
  title: z.string().min(5),
  summary: z.string().min(20).max(220),
  /** Título solo para Google (la etiqueta <title>). Corto (≤ 60) y con lo que busca la gente delante. El H1 sigue siendo `title`. */
  seoTitle: z.string().min(10).max(62).optional(),
  /** Meta descripción para Google (≤ 160). Si falta, se usa `summary`. */
  seoDescription: z.string().min(50).max(160).optional(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.enum(Object.keys(newsCategories) as [keyof typeof newsCategories, ...(keyof typeof newsCategories)[]]),
  draft: z.boolean().default(false),
  youtubeId: z.string().regex(/^[\w-]{11}$/).optional(),
  /** Foto de portada propia (ruta en /public). Nunca fotos de terceros sin licencia. */
  image: z.string().startsWith("/").optional(),
  imageAlt: z.string().optional(),
  sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
  tags: z.array(z.string()).default([]),
  /** "guide" = guía evergreen (schema Article); por defecto, noticia. */
  kind: z.enum(["news", "guide"]).default("news"),
  /** Preguntas frecuentes: se pintan al final y van como FAQPage en los datos estructurados. */
  faq: z.array(z.object({ q: z.string().min(5), a: z.string().min(10) })).default([]),
  /** Colección del catálogo de guías (ver src/content/guides.ts) y orden dentro de ella. */
  collection: z.string().optional(),
  order: z.number().int().default(99),
  /** Solo en traducciones (content/news/<idioma>/): slug del artículo original en español. */
  translationOf: z.string().optional(),
});

export type Block = { type: "html"; html: string } | { type: "video" | "affiliate" | "product"; id: string };
import { addHeadingIds, type TocItem } from "./headings";
export type { TocItem };
export type Article = z.infer<typeof schema> & { slug: string; readingMinutes: number; blocks: Block[]; toc: TocItem[]; locale: NewsLocale };
export type NewsLocale = Locale;


const SHORTCODE = /\{\{\s*(video|affiliate|product):([\w-]+)\s*\}\}/g;

/**
 * Fotos dentro del texto: tamaño real (evita saltos de maquetación), carga diferida y
 * versiones WebP/AVIF a varios anchos a través del optimizador de imágenes de Next.
 */
async function enhanceImages(html: string): Promise<string> {
  const re = /<img ([^>]*?)src="(\/[^"]+)"([^>]*)>/g;
  const matches = [...html.matchAll(re)];
  if (!matches.length) return html;
  const sharp = (await import("sharp")).default;
  let out = html;
  for (const m of matches) {
    const [tag, pre, src, post] = m as unknown as [string, string, string, string];
    let size = "";
    try {
      const meta = await sharp(join(process.cwd(), "public", src)).metadata();
      if (meta.width && meta.height) size = ` width="${meta.width}" height="${meta.height}"`;
    } catch {}
    const opt = (w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
    const srcset = [640, 828, 1200].map((w) => `${opt(w)} ${w}w`).join(", ");
    out = out.replace(tag, `<img ${pre}src="${opt(1200)}" srcset="${srcset}" sizes="(min-width: 768px) 680px, 100vw"${size} loading="lazy" decoding="async"${post}>`);
  }
  return out;
}

function toBlocks(md: string): Block[] {
  const blocks: Block[] = [];
  let last = 0;
  for (const m of md.matchAll(SHORTCODE)) {
    const before = md.slice(last, m.index);
    if (before.trim()) blocks.push({ type: "html", html: marked.parse(before, { async: false }) });
    blocks.push({ type: m[1] as "video" | "affiliate" | "product", id: m[2]! });
    last = m.index! + m[0].length;
  }
  const rest = md.slice(last);
  if (rest.trim()) blocks.push({ type: "html", html: marked.parse(rest, { async: false }) });
  return blocks;
}

const cache: Partial<Record<NewsLocale, Promise<Article[]>>> = {};

async function load(locale: NewsLocale): Promise<Article[]> {
  const dir = locale === "es" ? DIR : join(DIR, locale);
  const files = (await readdir(dir).catch(() => [])).filter((f) => f.endsWith(".md"));
  const all = await Promise.all(
    files.map(async (f) => {
      const raw = await readFile(join(dir, f), "utf8");
      const { data, content } = matter(raw);
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        console.warn(`[news] ${f} ignorado: ${parsed.error.issues.map((i) => i.path.join(".") + " " + i.message).join("; ")}`);
        return null;
      }
      const words = content.split(/\s+/).length;
      const enhanced = await Promise.all(toBlocks(content).map(async (b) => (b.type === "html" ? { ...b, html: await enhanceImages(b.html) } : b)));
      const { blocks, toc } = addHeadingIds(enhanced);
      return { ...parsed.data, slug: f.replace(/\.md$/, ""), readingMinutes: Math.max(1, Math.round(words / 220)), blocks, toc, locale };
    }),
  );
  const showDrafts = process.env.NODE_ENV !== "production";
  return all
    .filter((a): a is Article => a !== null && (showDrafts || !a.draft))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getArticles(locale: NewsLocale = "es") {
  if (process.env.NODE_ENV !== "production") return load(locale);
  cache[locale] ??= load(locale);
  return cache[locale]!;
}

export async function getArticle(slug: string, locale: NewsLocale = "es") {
  return (await getArticles(locale)).find((a) => a.slug === slug) ?? null;
}

/** Rutas del mismo artículo en cada idioma (para hreflang y el selector). */
export async function articleLanguages(a: Article): Promise<Record<string, string>> {
  const esSlug = a.locale === "es" ? a.slug : a.translationOf;
  if (!esSlug) return {};
  const out: Record<string, string> = { es: href("es", "news", `/${esSlug}`) };
  for (const l of locales) {
    if (l === "es") continue;
    const t = (await getArticles(l)).find((x) => x.translationOf === esSlug);
    if (t) out[l] = href(l, "news", `/${t.slug}`);
  }
  if (Object.keys(out).length === 1) return {};
  out["x-default"] = out.en ?? out.es!;
  return out;
}

/** Portada del artículo: foto propia, o la miniatura del vídeo si lo hay. */
export function coverOf(a: Pick<Article, "image" | "youtubeId">): string | null {
  if (a.image) return a.image;
  if (a.youtubeId) return `https://i.ytimg.com/vi/${a.youtubeId}/maxresdefault.jpg`;
  return null;
}
