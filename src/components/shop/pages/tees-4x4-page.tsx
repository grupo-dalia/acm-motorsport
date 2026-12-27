import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import type { Product } from "@/domain/catalog";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { siteT } from "@/i18n/site";
import { localizeProduct } from "@/i18n/product";
import { TEES_4X4_SLUG, tees4x4T } from "@/i18n/tees-4x4";
import { hoodiesT } from "@/i18n/hoodies";

export function tees4x4Metadata(locale: Locale): Metadata {
  const t = tees4x4T(locale);
  return pageMetadata({ title: t.seoTitle, description: t.seoDescription, path: href(locale, "tees4x4"), languages: languagesFor("tees4x4"), locale: ogLocale[locale] });
}

/** Camisetas y sudaderas de todoterreno de la tienda, destacadas primero. */
export function pick4x4(products: Product[]) {
  const ok = products.filter((p) => !p.demo && p.fulfillment !== "affiliate" && TEES_4X4_SLUG.test(p.slug));
  const byFeatured = (a: Product, b: Product) => Number(b.featured) - Number(a.featured);
  return {
    tees: ok.filter((p) => p.category === "camisetas").sort(byFeatured),
    hoodies: ok.filter((p) => p.category === "sudaderas").sort(byFeatured),
  };
}

/** Página de colección "Camisetas 4x4" en los seis idiomas. Estática, como la tienda: no leer `searchParams`. */
export async function Tees4x4Page({ locale }: { locale: Locale }) {
  const t = tees4x4T(locale);
  const all = (await catalog.listProducts().catch(() => [] as Product[])).map((p) => localizeProduct(p, locale));
  const { tees, hoodies } = pick4x4(all);
  const shop = href(locale, "shop");
  const crumbs = [{ label: shopT(locale).shop, href: shop }, { label: t.crumb, href: href(locale, "tees4x4") }];
  const home = locale === "es" ? undefined : { label: siteT(locale).home, href: href(locale, "home") };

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
      {tees.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t.crumb,
            itemListElement: tees.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(href(locale, "shop", `/${p.slug}`)), name: p.name })),
          }}
        />
      )}

      <PageHero tone="paper" title={t.title} lead={t.lead} crumbs={crumbs} home={home}>
        <div className="mt-8 max-w-[64ch] space-y-4 text-lg text-slate">
          {t.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
      </PageHero>

      <section className="on-paper pb-20 lg:pb-28">
        <Container>
          <h2 className="t-display max-w-[20ch]">{t.gridTitle}</h2>
          {tees.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {tees.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
            </div>
          ) : (
            <p className="mt-6 text-lg text-slate"><Link href={shop} className="link-u">{t.allShop}</Link></p>
          )}

          {hoodies.length > 0 && (
            <>
              <h2 className="t-title mt-24">{t.hoodiesTitle}</h2>
              <p className="mt-2"><Link href={href(locale, "hoodies")} className="link-u">{hoodiesT(locale).gridTitle} →</Link></p>
              <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
                {hoodies.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
              </div>
            </>
          )}

          <div className="mt-16 flex flex-wrap items-center gap-6">
            <ButtonLink href={shop}>{t.allShop}</ButtonLink>
            <Link href={href(locale, "giftCard")} className="link-u">{t.giftLink}</Link>
          </div>
        </Container>
      </section>

      <section className="on-paper border-t border-line-dark">
        <Container className="py-20 lg:py-28">
          <h2 className="t-display">{t.pointsTitle}</h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {t.points.map((p) => (
              <div key={p.title}>
                <dt className="t-sub">{p.title}</dt>
                <dd className="mt-2 text-slate">{p.text}</dd>
              </div>
            ))}
          </dl>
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
        </Container>
      </section>
    </>
  );
}
