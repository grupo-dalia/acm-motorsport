import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { collectionById } from "@/content/guides";
import { YouTubePlayer } from "@/components/media/youtube-player";
import { AffiliateBox } from "@/components/news/affiliate-box";
import { ProductInline } from "@/components/news/product-inline";
import { ShopPick } from "@/components/news/shop-pick";
import { ArticleCard } from "@/components/news/article-card";
import { articleLanguages, coverOf, getArticle, getArticles, newsCategories, type NewsLocale } from "@/lib/news";
import { newsCategoriesEn } from "@/lib/news-categories";
import Image from "next/image";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";

export type Params = Promise<{ slug: string }>;

const ui = {
  es: { guides: "Guías", news: "Noticias", updated: "Actualizado el", by: "Por", toc: "Índice", inGuide: "En esta guía", series: "Serie", faq: "Preguntas frecuentes", sources: "Fuentes", keepWith: (t: string) => `Sigue con «${t}»`, moreGuides: "Más guías", moreNews: "Más artículos", base: "/noticias", guidesHref: "/guias", newsHref: "/noticias", home: undefined as undefined | { label: string; href: string } },
  en: { guides: "Guides", news: "News", updated: "Updated", by: "By", toc: "Contents", inGuide: "In this guide", series: "Series", faq: "FAQ", sources: "Sources", keepWith: (t: string) => `More from “${t}”`, moreGuides: "More guides", moreNews: "More articles", base: "/en/news", guidesHref: "/en/news", newsHref: "/en/news", home: { label: "Home", href: "/en" } },
};

export async function articleStaticParams(locale: NewsLocale = "es") {
  return (await getArticles(locale)).map((a) => ({ slug: a.slug }));
}

export async function articleMetadata(params: Params, locale: NewsLocale = "es"): Promise<Metadata> {
  const a = await getArticle((await params).slug, locale);
  if (!a) return {};
  const languages = await articleLanguages(a);
  const meta = pageMetadata({ title: a.seoTitle ?? a.title, description: a.seoDescription ?? a.summary, path: `${ui[locale].base}/${a.slug}`, image: coverOf(a) ?? undefined, ...(Object.keys(languages).length ? { languages } : {}), locale: locale === "es" ? "es_ES" : "en_US" });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: a.date.toISOString(), modifiedTime: (a.updated ?? a.date).toISOString(), authors: [site.founder] }, ...(a.draft ? { robots: { index: false } } : {}) };
}

export async function ArticlePage({ params, locale = "es" }: { params: Params; locale?: NewsLocale }) {
  const a = await getArticle((await params).slug, locale);
  if (!a) notFound();
  const t = ui[locale];
  const cats = locale === "es" ? newsCategories : newsCategoriesEn;
  const all = await getArticles(locale);
  const series = a.collection ? collectionById(a.collection) : undefined;
  const siblings = series ? all.filter((x) => x.slug !== a.slug && x.collection === a.collection).sort((x, y) => x.order - y.order) : [];
  const more = [...siblings, ...all.filter((x) => x.slug !== a.slug && !siblings.includes(x) && (a.kind !== "guide" || x.kind === "guide"))].slice(0, 3);
  const crumbRoot = a.kind === "guide" ? { label: t.guides, href: t.guidesHref } : { label: t.news, href: t.newsHref };

  const ld = {
    "@context": "https://schema.org",
    "@type": a.kind === "guide" || a.category === "taller" || a.category === "overland" ? "Article" : "NewsArticle",
    headline: a.title,
    description: a.summary,
    datePublished: a.date.toISOString(),
    dateModified: (a.updated ?? a.date).toISOString(),
    author: { "@type": "Person", name: site.founder, url: absoluteUrl("/motorsport") },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
    inLanguage: locale,
    mainEntityOfPage: absoluteUrl(`${t.base}/${a.slug}`),
    image: [(() => { const c = coverOf(a); return c ? (c.startsWith("/") ? absoluteUrl(c) : c) : absoluteUrl("/opengraph-image"); })()],
  };

  return (
    <div className="on-paper">
      <JsonLd data={ld} />
      {a.faq.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
      <Container className="pb-24 pt-28 lg:pb-36 lg:pt-36">
        <Breadcrumbs home={t.home} items={[crumbRoot, { label: a.title, href: `${t.base}/${a.slug}` }]} />
        <header className="mt-10 max-w-4xl">
          <p className="text-slate">
            <Link href={`${t.newsHref}?categoria=${a.category}`} className="hover:underline">{cats[a.category]}</Link> · <time dateTime={a.date.toISOString()}>{formatDate(a.date.toISOString(), undefined, locale)}</time>
            {a.updated && a.updated.getTime() > a.date.getTime() && <> · {t.updated} <time dateTime={a.updated.toISOString()}>{formatDate(a.updated.toISOString(), undefined, locale)}</time></>} · {a.readingMinutes} min
          </p>
          <h1 className="t-display mt-5">{a.title}</h1>
          <p className="t-lead mt-6 text-slate">{a.summary}</p>
          <p className="mt-6 t-small">{t.by} {site.founder}</p>
        </header>

        {a.youtubeId ? (
          <YouTubePlayer id={a.youtubeId} title={a.title} size="lg" className="mt-12 rounded-[6px]" />
        ) : a.image ? (
          <figure className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[6px] bg-mist lg:aspect-[21/9]">
            <Image src={a.image} alt={a.imageAlt ?? ""} fill priority sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" />
          </figure>
        ) : null}

        {(a.toc.length >= 3 || (series && siblings.length > 0)) && (
          <nav aria-label={t.toc} className="mt-12 grid max-w-[68ch] gap-8 rounded-[8px] border border-line-dark p-6 sm:p-8">
            {a.toc.length >= 3 && (
              <div>
                <p className="t-small uppercase tracking-[0.14em] text-slate">{t.inGuide}</p>
                <ol className="mt-3 space-y-1.5 text-base">
                  {a.toc.map((it) => <li key={it.id}><a href={`#${it.id}`} className="link-u">{it.text}</a></li>)}
                </ol>
              </div>
            )}
            {series && siblings.length > 0 && (
              <div>
                <p className="t-small uppercase tracking-[0.14em] text-slate">{t.series} · {series.title}</p>
                <ol className="mt-3 space-y-1.5 text-base">
                  {[a, ...siblings].sort((x, y) => x.order - y.order).map((g) => (
                    <li key={g.slug}>
                      {g.slug === a.slug ? <strong aria-current="page">{g.title}</strong> : <Link href={`${t.base}/${g.slug}`} className="link-u">{g.title}</Link>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </nav>
        )}

        <div className="article mt-12 max-w-[68ch] text-lg leading-[1.75] text-ink/85">
          {a.blocks.map((b, i) => {
            if (b.type === "html") return <div key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
            if (b.type === "affiliate") return <AffiliateBox key={i} id={b.id} locale={locale} />;
            if (b.type === "product") return <ProductInline key={i} slug={b.id} locale={locale} />;
            return <YouTubePlayer key={i} id={b.id} title={a.title} className="my-10 rounded-[6px]" />;
          })}
        </div>

        {a.faq.length > 0 && (
          <section className="mt-16 max-w-[68ch]" aria-labelledby="faq">
            <h2 id="faq" className="t-title">{t.faq}</h2>
            <div className="mt-6 border-t border-line-dark">
              {a.faq.map((f) => (
                <details key={f.q} className="group border-b border-line-dark py-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold marker:hidden">
                    <span className="flex items-start justify-between gap-6">
                      {f.q}
                      <span aria-hidden className="text-racing transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-lg leading-[1.7] text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {a.sources.length > 0 && (
          <section className="mt-14 max-w-[68ch] border-t border-line-dark pt-6" aria-label={t.sources}>
            <h2 className="t-sub">{t.sources}</h2>
            <ul className="mt-3 space-y-1.5 text-slate">
              {a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link-u">{s.title}</a></li>)}
            </ul>
          </section>
        )}

        <ShopPick article={a} locale={locale} className="mt-20 max-w-[920px]" />

        {more.length > 0 && (
          <section className="mt-24" aria-labelledby="more">
            <h2 id="more" className="t-title">{siblings.length ? t.keepWith(series!.title) : a.kind === "guide" ? t.moreGuides : t.moreNews}</h2>
            <div className="mt-6 grid gap-x-8 md:grid-cols-3">{more.map((m) => <ArticleCard key={m.slug} a={m} className="py-6" />)}</div>
          </section>
        )}
      </Container>
    </div>
  );
}
