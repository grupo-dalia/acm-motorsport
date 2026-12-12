import { siteT } from "@/i18n/site";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PromoBanner } from "@/components/promo/promo-banner";
import { ClubSignup } from "@/components/forms/club-signup";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { categories, fulfillmentLabels, queryProducts, type CategorySlug, type FulfillmentType, type ShopQuery } from "@/domain/catalog";
import { campaignShareMetadata, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { effectiveCommerceMode } from "@/lib/env";
import { href as lhref, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { localizeProduct } from "@/i18n/product";

export function shopMetadata(locale: Locale = "es"): Metadata {
  const t = shopT(locale);
  const shopMeta = { title: t.shopTitle, description: t.shopDescription, path: lhref(locale, "shop"), languages: languagesFor("shop"), locale: ogLocale[locale] };
  const base = pageMetadata(shopMeta);
  if (locale !== "es") return base;
  const share = campaignShareMetadata({ title: shopMeta.title, description: shopMeta.description, url: absoluteUrl(shopMeta.path) });
  return share ? { ...base, ...share } : base;
}

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function parseQuery(sp: Record<string, string | string[] | undefined>): ShopQuery {
  const cat = one(sp.categoria);
  const tipo = one(sp.tipo);
  const orden = one(sp.orden);
  return {
    q: one(sp.q)?.slice(0, 80),
    categoria: categories.some((c) => c.slug === cat) ? (cat as CategorySlug) : undefined,
    tipo: tipo && tipo in fulfillmentLabels ? (tipo as FulfillmentType) : undefined,
    orden: (["destacados", "precio-asc", "precio-desc", "nombre"] as const).find((o) => o === orden),
  };
}

function qhref(root: string, base: ShopQuery, patch: Partial<ShopQuery>) {
  const params = new URLSearchParams();
  Object.entries({ ...base, ...patch }).forEach(([k, v]) => v && params.set(k, String(v)));
  const s = params.toString();
  return s ? `${root}?${s}` : root;
}

export async function ShopPage({ searchParams, locale = "es" }: { searchParams: SP; locale?: Locale }) {
  const t = shopT(locale);
  const root = lhref(locale, "shop");
  const href = (base: ShopQuery, patch: Partial<ShopQuery>) => qhref(root, base, patch);
  const query = parseQuery(await searchParams);
  const products = queryProducts((await catalog.listProducts()).map((p) => localizeProduct(p, locale)), query);
  const es = locale === "es";
  const filtered = Boolean(query.q || query.categoria || query.tipo);

  return (
    <>
      <PageHero tone="paper" title={t.shop} lead={t.shopLead} crumbs={[{ label: t.shop, href: root }]} home={es ? undefined : { label: siteT(locale).home, href: lhref(locale, "home") }}>
        {effectiveCommerceMode() !== "live" && <p className="mt-8 inline-block rounded-[6px] bg-mist px-4 py-3 t-small">{t.testMode}</p>}
        {es && <>
        <Link href="/tienda/recambios" className="mt-6 flex max-w-xl items-center gap-4 rounded-[6px] bg-ink p-5 text-paper no-underline hover:bg-ink/90">
          <span className="flex-1">
            <span className="block t-sub">Recambios 4x4</span>
            <span className="block t-small opacity-75">Mitsubishi Pajero y Lada Niva, por marca y modelo, con Euro4x4parts.</span>
          </span>
          <span aria-hidden className="text-2xl">→</span>
        </Link>
        <Link href="/descuentos" className="mt-3 flex max-w-xl items-center gap-4 rounded-[6px] bg-racing p-5 text-paper no-underline hover:bg-racing-dark">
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
          <div className="flex flex-col gap-4 border-y border-line-dark py-5">
            <nav aria-label={t.categoriesLabel} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <ul className="flex w-max gap-1">
                <li><Link href={href(query, { categoria: undefined })} className={chip(!query.categoria)}>{t.all}</Link></li>
                {categories.map((c) => (
                  <li key={c.slug}><Link href={href(query, { categoria: c.slug })} className={chip(query.categoria === c.slug)} aria-current={query.categoria === c.slug ? "true" : undefined}>{t.categories[c.slug] ?? c.name}</Link></li>
                ))}
              </ul>
            </nav>
            <form action={root} method="get" role="search" className="flex flex-wrap items-center gap-2">
              {query.categoria && <input type="hidden" name="categoria" value={query.categoria} />}
              <label className="flex-1">
                <span className="sr-only">{t.search}</span>
                <input name="q" type="search" defaultValue={query.q} placeholder={t.search} className="h-10 w-full min-w-40 rounded-[var(--radius-btn)] bg-mist px-3 placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-ink/20" />
              </label>
              <label>
                <span className="sr-only">{t.saleType}</span>
                <select name="tipo" defaultValue={query.tipo ?? ""} className="h-10 rounded-[var(--radius-btn)] bg-mist px-3">
                  <option value="">{t.allTypes}</option>
                  {(Object.keys(fulfillmentLabels) as FulfillmentType[]).map((ft) => <option key={ft} value={ft}>{(t.fulfillment[ft] ?? fulfillmentLabels[ft]).short}</option>)}
                </select>
              </label>
              <label>
                <span className="sr-only">{t.sort}</span>
                <select name="orden" defaultValue={query.orden ?? "destacados"} className="h-10 rounded-[var(--radius-btn)] bg-mist px-3">
                  <option value="destacados">{t.sortFeatured}</option>
                  <option value="precio-asc">{t.sortPriceAsc}</option>
                  <option value="precio-desc">{t.sortPriceDesc}</option>
                  <option value="nombre">{t.sortName}</option>
                </select>
              </label>
              <button type="submit" className="h-10 rounded-[var(--radius-btn)] bg-ink px-4 font-medium text-paper">{t.apply}</button>
            </form>
          </div>

          <div className="flex items-center justify-between py-6 t-small text-slate">
            <p aria-live="polite">{t.products(products.length)}</p>
            {filtered && <Link href={root} className="link-u text-ink">{t.clearFilters}</Link>}
          </div>

          {products.length === 0 ? (
            <div className="py-24">
              <p className="t-title">{t.noResults}</p>
              <p className="mt-3 text-slate">{t.noResultsHint} <Link href={root} className="link-u text-ink">{t.seeAll}</Link>.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
              {products.map((p) => <ProductCard key={p.id} product={p} headingLevel={2} locale={locale} />)}
            </div>
          )}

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

function chip(active: boolean) {
  return cn("inline-flex h-10 items-center rounded-full px-4 font-medium transition-colors", active ? "bg-ink text-paper" : "text-slate hover:bg-mist hover:text-ink");
}
