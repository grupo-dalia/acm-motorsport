import { siteT } from "@/i18n/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductPurchase } from "@/components/shop/product-purchase";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { categories, relatedProducts } from "@/domain/catalog";
import { JsonLd, pageMetadata, productLd } from "@/lib/seo";
import Link from "next/link";
import { TrackViewContent } from "@/components/analytics/track-view-content";
import { activeZonesSummary, anyActiveDutiesZone } from "@/domain/shipping";
import { DUTIES_NOTICE } from "@/content/shipping";
import { pinnedRecommendations } from "@/content/promo";
import { activeCampaign } from "@/content/pricing";
import { shippingRules } from "@/domain/cart";
import { formatPrice } from "@/lib/format";
import { SurveyPrompt } from "@/components/shop/survey-prompt";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { localizeProduct } from "@/i18n/product";

export type Params = Promise<{ slug: string }>;

export async function productStaticParams() {
  return (await catalog.listProducts()).map((p) => ({ slug: p.slug }));
}

export async function productMetadata(params: Params, locale: Locale = "es"): Promise<Metadata> {
  const raw = await catalog.getProductBySlug((await params).slug);
  if (!raw) return {};
  const product = localizeProduct(raw, locale);
  const meta = pageMetadata({ title: product.name, description: `${product.tagline} ${product.description}`.slice(0, 158), path: href(locale, "shop", `/${product.slug}`), languages: languagesFor("shop", `/${product.slug}`), locale: ogLocale[locale] });
  return product.demo ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export async function ProductPage({ params, locale = "es" }: { params: Params; locale?: Locale }) {
  const raw = await catalog.getProductBySlug((await params).slug);
  if (!raw) notFound();
  const t = shopT(locale);
  const es = locale === "es";
  const product = localizeProduct(raw, locale);
  const related = relatedProducts(await catalog.listProducts(), raw, 4, pinnedRecommendations).map((p) => localizeProduct(p, locale));
  const category = categories.find((c) => c.slug === product.category);

  return (
    <div className="on-paper">
      <JsonLd data={productLd(product, href(locale, "shop", `/${product.slug}`))} />
      {product.fulfillment !== "affiliate" && !product.demo && (
        <TrackViewContent contentIds={product.variants.filter((v) => v.available).map((v) => v.sku || v.id)} valueCents={product.priceCents} />
      )}
      <Container className="pb-24 pt-24 lg:pb-36 lg:pt-32">
        <Breadcrumbs home={es ? undefined : { label: siteT(locale).home, href: href(locale, "home") }} items={[{ label: t.shop, href: href(locale, "shop") }, ...(category ? [{ label: t.categories[category.slug] ?? category.name, href: `${href(locale, "shop")}?categoria=${category.slug}` }] : []), { label: product.name, href: href(locale, "shop", `/${product.slug}`) }]} />
        <div className="mt-8"><ProductPurchase product={product} locale={locale} /></div>

        {related.length > 0 && (
          <section className="mt-16 lg:mt-24" aria-labelledby="rel-title">
            <h2 id="rel-title" className="t-title">{t.youMayLike}</h2>
            {es && <p className="mt-2 text-slate">{activeCampaign() ? `También con el ${activeCampaign()!.label.replace(/^.*?(−\d+ ?%)$/, "$1")}` : "Combínala"}{shippingRules().promo ? " y el envío es gratis hasta Reyes." : ` y envío gratis desde ${formatPrice(shippingRules().freeFromCents)}.`}</p>}
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {related.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
            </div>
          </section>
        )}

        {product.fulfillment !== "affiliate" && (
          <dl className="mt-24 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-3">
            {(es ? [
              ["Envíos", `${activeZonesSummary()}${anyActiveDutiesZone() ? ` A EE. UU., Reino Unido, Canadá y Australia se fabrica allí, sin aduanas. En el resto fuera de la UE: ${DUTIES_NOTICE.charAt(0).toLowerCase()}${DUTIES_NOTICE.slice(1)}` : ""}`, "/legal/envios"],
              ["Devoluciones", "14 días, salvo productos personalizados.", "/legal/devoluciones"],
              ["Pago", "Pasarela segura externa. No guardamos datos de tarjeta.", "/legal/condiciones"],
            ] : [
              [t.shipping, siteT(locale).shippingBlock, "/legal/envios"],
              [t.returns, t.returnsText, "/legal/devoluciones"],
              [t.payment, t.paymentText, "/legal/condiciones"],
            ]).map(([title, d, h]) => (
              <div key={title}>
                <dt className="t-sub">{title}</dt>
                <dd className="mt-2 text-slate">{d} <Link href={h!} className="link-u text-ink">{t.terms}</Link></dd>
              </div>
            ))}
          </dl>
        )}

      </Container>
      {es && product.fulfillment !== "affiliate" && !product.demo && <SurveyPrompt productName={product.name} />}
    </div>
  );
}
