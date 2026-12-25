import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { YouTubePlayer } from "@/components/media/youtube-player";
import { ShopPick } from "@/components/news/shop-pick";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { affiliateById } from "@/content/affiliates";
import { getArticles } from "@/lib/news";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";
import { starlinkT } from "@/i18n/starlink";

const VIDEO = "3aBYyv4A7fs";

export function starlinkMetadata(locale: Locale): Metadata {
  const t = starlinkT(locale);
  return pageMetadata({
    title: t.seoTitle,
    description: t.seoDescription,
    path: href(locale, "starlink"),
    image: `https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`,
    languages: languagesFor("starlink"),
    locale: ogLocale[locale],
  });
}

/**
 * Página de aterrizaje del referido de Starlink en los seis idiomas.
 * Divulgación siempre visible. Cifras de recompensa solo en español (ver src/i18n/starlink.ts).
 * Cierra con dos camisetas de la tienda (las de Starlink en article-products.ts).
 */
export async function StarlinkPage({ locale }: { locale: Locale }) {
  const t = starlinkT(locale);
  // Las traducciones no repiten `collection`: se reconocen por su original en español.
  const esGuides = (await getArticles("es")).filter((g) => g.collection === "starlink");
  const order = new Map(esGuides.map((g) => [g.slug, g.order]));
  const guides = locale === "es"
    ? esGuides.sort((x, y) => x.order - y.order)
    : (await getArticles(locale))
        .filter((g) => g.collection === "starlink" || (g.translationOf && order.has(g.translationOf)))
        .sort((x, y) => (order.get(x.translationOf ?? "") ?? x.order) - (order.get(y.translationOf ?? "") ?? y.order));
  const a = affiliateById("starlink");
  const go = a?.url ? "/go/starlink" : null;
  const crumbs = [{ label: t.crumb, href: href(locale, "starlink") }];
  const home = locale === "es" ? undefined : { label: siteT(locale).home, href: href(locale, "home") };

  const cta = go ? (
    <a href={go} rel="sponsored nofollow" className="inline-flex h-14 items-center rounded-[var(--radius-btn)] bg-racing px-8 text-lg font-medium text-paper no-underline transition-colors hover:bg-racing-dark">
      {t.cta}
    </a>
  ) : null;

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero title={t.title} lead={t.lead} crumbs={crumbs} home={home}>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          {cta}
          <p className="t-small opacity-60">{t.note}</p>
        </div>
      </PageHero>

      <section className="on-paper">
        <Container className="grid gap-14 py-24 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-5">
            <h2 className="t-display">{t.howTitle}</h2>
            <ol className="mt-10 space-y-8 text-lg">
              {t.steps.map((s) => (
                <li key={s.title}><strong className="block t-title">{s.title}</strong><span className="text-slate">{s.text}</span></li>
              ))}
            </ol>
            <div className="mt-12">{cta}</div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-title">{t.roofTitle}</h2>
            <p className="mt-4 text-lg text-slate">{t.roofText}</p>
            <YouTubePlayer id={VIDEO} title={t.videoTitle} className="mt-8 rounded-[6px]" />
          </div>
        </Container>
      </section>

      {guides.length > 0 && (
        <section className="on-paper border-t border-line-dark">
          <Container className="py-20 lg:py-28">
            <h2 className="t-display max-w-[20ch]">{t.guidesTitle}</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-slate">{t.guidesLead}</p>
            <ul className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug} className="border-t border-line-dark pt-4">
                  <Link href={href(locale, "news", `/${g.slug}`)} className="t-sub hover:underline hover:decoration-1 hover:underline-offset-4">{g.title}</Link>
                  <p className="mt-2 text-base text-slate">{g.summary}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="on-paper border-t border-line-dark">
        <Container className="py-20 lg:py-24">
          <ShopPick article={{ slug: "starlink", category: "overland", tags: ["starlink"], collection: "starlink" }} locale={locale} className="max-w-[920px]" />
        </Container>
      </section>

      <section className="bg-midnight">
        <Container className="py-24 lg:py-32">
          <h2 className="t-display max-w-[18ch]">{t.faqTitle}</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {t.faqs.map((f) => (
              <div key={f.q}>
                <dt className="t-title">{f.q}</dt>
                <dd className="mt-3 text-lg opacity-75">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-16 max-w-[70ch] t-small opacity-60">{t.disclosure}</p>
        </Container>
      </section>
    </>
  );
}
