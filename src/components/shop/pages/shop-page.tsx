import { siteT } from "@/i18n/site";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PromoBanner } from "@/components/promo/promo-banner";
import { ClubSignup } from "@/components/forms/club-signup";
import { Container } from "@/components/ui/container";
import { GameCard } from "@/components/juego/game-card";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { ShopBrowser } from "@/components/shop/shop-browser";
import { fulfillmentLabels, type FulfillmentType } from "@/domain/catalog";
import { campaignShareMetadata, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { effectiveCommerceMode } from "@/lib/env";
import { href as lhref, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { localizeProduct } from "@/i18n/product";
import { tees4x4T } from "@/i18n/tees-4x4";
import { hoodiesT } from "@/i18n/hoodies";
import { giftsT } from "@/i18n/gifts";

export function shopMetadata(locale: Locale = "es"): Metadata {
  const t = shopT(locale);
  const shopMeta = { title: t.shopTitle, description: t.shopDescription, path: lhref(locale, "shop"), languages: languagesFor("shop"), locale: ogLocale[locale] };
  const base = pageMetadata(shopMeta);
  const share = campaignShareMetadata({ title: shopMeta.title, description: shopMeta.description, url: absoluteUrl(shopMeta.path) }, locale);
  return share ? { ...base, ...share } : base;
}

/** Estática a propósito: filtros, buscador y orden van en el navegador (ver ShopBrowser). No leer `searchParams` aquí. */
export async function ShopPage({ locale = "es" }: { locale?: Locale }) {
  const t = shopT(locale);
  const root = lhref(locale, "shop");
  const products = (await catalog.listProducts()).map((p) => localizeProduct(p, locale));
  const es = locale === "es";
  const tees = tees4x4T(locale);
  const hoodies = hoodiesT(locale);
  const gifts = giftsT(locale);

  return (
    <>
      <PageHero tone="paper" title={t.shop} lead={t.shopLead} crumbs={[{ label: t.shop, href: root }]} home={es ? undefined : { label: siteT(locale).home, href: lhref(locale, "home") }}>
        {effectiveCommerceMode() !== "live" && <p className="mt-8 inline-block rounded-[6px] bg-mist px-4 py-3 t-small">{t.testMode}</p>}
        <Link href={lhref(locale, "tees4x4")} className="mt-6 flex max-w-xl items-center gap-4 rounded-[6px] bg-racing p-5 text-paper no-underline hover:bg-racing-dark">
          <span className="flex-1">
            <span className="block t-sub">{tees.shopCardTitle}</span>
            <span className="block t-small opacity-85">{tees.shopCardText}</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        <Link href={lhref(locale, "hoodies")} className="mt-3 flex max-w-xl items-center gap-4 rounded-[6px] bg-ink p-5 text-paper no-underline hover:bg-ink/90">
          <span className="flex-1">
            <span className="block t-sub">{hoodies.shopCardTitle}</span>
            <span className="block t-small opacity-85">{hoodies.shopCardText}</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        <Link href={lhref(locale, "gifts")} className="mt-3 flex max-w-xl items-center gap-4 rounded-[6px] bg-ink p-5 text-paper no-underline hover:bg-ink/90">
          <span className="flex-1">
            <span className="block t-sub">{gifts.shopCardTitle}</span>
            <span className="block t-small opacity-85">{gifts.shopCardText}</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        {es && <>
        <Link href="/tienda/recambios" prefetch={false} className="mt-3 flex max-w-xl items-center gap-4 rounded-[6px] bg-ink p-5 text-paper no-underline hover:bg-ink/90">
          <span className="flex-1">
            <span className="block t-sub">Recambios 4x4</span>
            <span className="block t-small opacity-75">Mitsubishi Pajero y Lada Niva, por marca y modelo, con Euro4x4parts.</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        <Link href="/descuentos" className="mt-3 flex max-w-xl items-center gap-4 rounded-[6px] bg-ink p-5 text-paper no-underline hover:bg-ink/90">
          <span className="flex-1">
            <span className="block t-sub">Códigos de descuento</span>
            <span className="block t-small opacity-85">Euro4x4parts, Full Carx, Starlink y más, con enlace directo.</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        </>}
      </PageHero>

      <section className="on-paper pb-24 lg:pb-36">
        <Container>
          {es && <PromoBanner className="mb-6" heading={false} />}
          {es && <ClubSignup className="mb-12" />}
          <ShopBrowser
            locale={locale}
            items={products.map((p) => ({
              id: p.id, name: p.name, tagline: p.tagline, description: p.description, tags: p.tags,
              category: p.category, fulfillment: p.fulfillment, priceCents: p.priceCents, featured: p.featured,
              card: <ProductCard product={p} headingLevel={2} locale={locale} />,
            }))}
          />

          <GameCard locale={locale} className="mt-24" />

          <dl className="mt-28 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-3">
            {(Object.keys(fulfillmentLabels) as FulfillmentType[]).map((ft) => (
              <div key={ft}>
                <dt className="t-sub">{(t.fulfillment[ft] ?? fulfillmentLabels[ft]).short}</dt>
                <dd className="mt-2 text-slate">{(t.fulfillment[ft] ?? fulfillmentLabels[ft]).long}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
