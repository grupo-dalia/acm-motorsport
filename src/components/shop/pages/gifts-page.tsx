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
import { collectionNames } from "@/i18n/collections";
import { GIFT_GROUPS, GIFT_GROUP_ORDER, giftsT, type GiftGroupId } from "@/i18n/gifts";

export function giftsMetadata(locale: Locale): Metadata {
  const t = giftsT(locale);
  return pageMetadata({ title: t.seoTitle, description: t.seoDescription, path: href(locale, "gifts"), languages: languagesFor("gifts"), locale: ogLocale[locale] });
}

/** Productos reales de cada grupo, en el orden de GIFT_GROUPS. Los que no están en Printful (o son demo) no salen. */
export function pickGiftGroups(products: Product[]): { id: GiftGroupId; products: Product[] }[] {
  const bySlug = new Map(products.filter((p) => !p.demo && p.fulfillment !== "affiliate").map((p) => [p.slug, p]));
  return GIFT_GROUP_ORDER.map((id) => ({ id, products: GIFT_GROUPS[id].map((s) => bySlug.get(s)).filter((p): p is Product => !!p) })).filter((g) => g.products.length > 0);
}

/** Página de colección "Regalos" en los seis idiomas. Estática, como la tienda: no leer `searchParams`. */
export async function GiftsPage({ locale }: { locale: Locale }) {
  const t = giftsT(locale);
  const all = (await catalog.listProducts().catch(() => [] as Product[])).map((p) => localizeProduct(p, locale));
  const groups = pickGiftGroups(all);
  const shop = href(locale, "shop");
  const crumbs = [{ label: shopT(locale).shop, href: shop }, { label: t.crumb, href: href(locale, "gifts") }];
  const home = locale === "es" ? undefined : { label: siteT(locale).home, href: href(locale, "home") };
  const listed = groups.flatMap((g) => g.products);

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
      {listed.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: t.crumb,
            itemListElement: listed.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(href(locale, "shop", `/${p.slug}`)), name: p.name })),
          }}
        />
      )}

      <PageHero tone="paper" title={t.title} lead={t.lead} crumbs={crumbs} home={home}>
        <div className="mt-8 max-w-[64ch] space-y-4 text-lg text-slate">
          {t.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
        {groups.length > 1 && (
          <nav aria-label={t.crumb} className="mt-8 flex flex-wrap gap-3">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="rounded-[6px] border border-line-dark px-4 py-2 t-small no-underline hover:bg-mist">{t.groups[g.id].title}</a>
            ))}
          </nav>
        )}
      </PageHero>

      {groups.length === 0 && (
        <section className="on-paper pb-20">
          <Container>
            <p className="text-lg text-slate"><Link href={shop} className="link-u">{t.allShop}</Link></p>
          </Container>
        </section>
      )}

      {groups.map((g) => (
        <section key={g.id} id={g.id} className="on-paper scroll-mt-24 pb-16 lg:pb-20">
          <Container>
            <h2 className="t-display max-w-[22ch]">{t.groups[g.id].title}</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-slate">{t.groups[g.id].lead}</p>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {g.products.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
            </div>
          </Container>
        </section>
      ))}

      <section className="on-paper pb-20 lg:pb-28">
        <Container>
          <div className="max-w-2xl rounded-[6px] bg-ink p-8 text-paper">
            <h2 className="t-title">{t.cardTitle}</h2>
            <p className="mt-3 opacity-85">{t.cardText}</p>
            <Link href={href(locale, "giftCard")} className="mt-5 inline-block link-u">{t.cardCta}</Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href={shop}>{t.allShop}</ButtonLink>
            <Link href={href(locale, "tees4x4")} className="link-u">{collectionNames[locale].tees}</Link>
            <Link href={href(locale, "hoodies")} className="link-u">{collectionNames[locale].hoodies}</Link>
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
