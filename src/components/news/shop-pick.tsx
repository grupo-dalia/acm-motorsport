import { href, sponsorshipHref, type Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";
import Link from "next/link";
import { catalog } from "@/integrations/commerce";
import { ProductCard } from "@/components/shop/product-card";
import { ButtonLink } from "@/components/ui/button";
import { productsForArticle } from "@/content/article-products";
import { activeShippingPromo, campaignPick, christmas, isLastMinute } from "@/content/pricing";
import type { Product } from "@/domain/catalog";
import { localizeProduct } from "@/i18n/product";
import { collectionNames } from "@/i18n/collections";

/**
 * Cierre de artículos y guías: dos camisetas que pegan con el tema, sin gritar.
 * En Navidad cambia el titular y lleva a la página de regalos.
 * Con una campaña en marcha (p. ej. Dakar, 9-23/1) cuenta la rebaja en su idioma y lleva a la tienda de ese idioma.
 * Debajo, enlaces a las colecciones (camisetas 4x4 y sudaderas) en su idioma: enlazado interno desde cada guía.
 */
export async function ShopPick({ article, className, locale = "es" }: { article: { slug: string; category: string; tags: string[]; collection?: string }; className?: string; locale?: Locale }) {
  const all = await catalog.listProducts().catch(() => [] as Product[]);
  const items = productsForArticle(article)
    .map((s) => all.find((p) => p.slug === s && p.fulfillment !== "affiliate"))
    .filter(Boolean) as Product[];
  if (!items.length) return null;
  const now = new Date();
  const promo = campaignPick(locale, now);
  const xmas = locale === "es" && activeShippingPromo(now) && now <= new Date(christmas.reyesBy);
  const late = locale === "es" && !xmas && isLastMinute(now);
  const en = locale !== "es";
  const t = siteT(locale);
  const c = collectionNames[locale];

  return (
    <section className={`rounded-[8px] bg-mist p-6 sm:p-8 ${className ?? ""}`} aria-labelledby="shop-pick">
      <div className="grid gap-8 sm:grid-cols-[1fr_1.4fr] sm:items-center">
        <div>
          {promo ? (
            <>
              <p className="t-small uppercase tracking-[0.14em] text-racing" data-testid="pick-campaign">{promo.kicker}</p>
              <h2 id="shop-pick" className="t-title mt-2">{promo.title}</h2>
              <p className="mt-3 text-slate">{promo.text}</p>
            </>
          ) : (
            <>
          <p className="t-small uppercase tracking-[0.14em] text-racing">{en ? t.pickKicker : xmas ? "Para regalar" : late ? "Regalo de última hora" : "De la tienda del equipo"}</p>
          <h2 id="shop-pick" className="t-title mt-2">{en ? t.pickTitle : xmas ? "Si sabes a quién le pega esto, ya tienes regalo" : late ? "¿Vas tarde para Reyes? Regálalo igual" : "Si te ha servido, llévatelo puesto"}</h2>
          <p className="mt-3 text-slate">
            {en ? t.pickText : xmas ? "Envío gratis hasta Reyes. Cada camiseta se imprime para ti y cada pedido empuja el Pajero un poco más cerca del Dakar." : late ? "Pide la camiseta, imprime nuestra tarjeta regalo y déjala el día 6. La prenda se imprime para esa persona y llega unos días después." : "Diseñadas por nosotros e impresas para cada pedido. Cada una empuja el Pajero un poco más cerca del Dakar."}
          </p>
            </>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <ButtonLink href={promo ? href(locale, "shop") : en ? href(locale, "shop") : xmas || late ? "/navidad" : "/tienda"}>{promo ? (en ? t.pickCta : "Ver la tienda") : en ? t.pickCta : xmas || late ? "Ver regalos" : "Ver la tienda"}</ButtonLink>
            <Link href={en ? sponsorshipHref(locale) : "/objetivo-dakar"} className="link-u">{en ? t.pickRoad : "El camino al Dakar"}</Link>
          </div>
          <p className="mt-5 text-slate" data-testid="pick-collections">
            {c.by} <Link href={href(locale, "tees4x4")} className="link-u">{c.tees}</Link> · <Link href={href(locale, "hoodies")} className="link-u">{c.hoodies}</Link>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {items.slice(0, 2).map((p) => <ProductCard key={p.id} product={localizeProduct(p, locale)} locale={locale} />)}
        </div>
      </div>
    </section>
  );
}
