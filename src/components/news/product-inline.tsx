import Link from "next/link";
import { catalog } from "@/integrations/commerce";
import { ProductVisual } from "@/components/shop/product-visual";
import { formatPrice } from "@/lib/format";
import { localizeProduct } from "@/i18n/product";
import { href, type Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";

/** Producto de la tienda insertado en un artículo: el puente entre el tráfico y la venta. */
export async function ProductInline({ slug, locale = "es" }: { slug: string; locale?: Locale }) {
  const raw = await catalog.getProductBySlug(slug);
  if (!raw) return null;
  const p = localizeProduct(raw, locale);
  const t = siteT(locale);
  const color = p.colors[0];
  return (
    <aside className="my-10 grid grid-cols-[96px_1fr] items-center gap-5 rounded-[8px] border border-line-dark p-4 text-ink sm:grid-cols-[120px_1fr]" aria-label={`${t.product}: ${p.name}`}>
      <ProductVisual product={p} colorId={color?.id} sizes="160px" className="aspect-square rounded-[4px]" showDemoTag={false} />
      <div className="text-base">
        <p className="t-small text-slate">{t.pickKicker}</p>
        <p className="t-sub mt-1">{p.name}</p>
        <p className="mt-1 text-slate">{p.tagline}</p>
        <Link href={href(locale, "shop", `/${p.slug}`)} className="mt-3 inline-block font-medium">{p.fulfillment === "affiliate" ? t.seeProduct : `${t.buy} · ${formatPrice(p.priceCents, locale)}`}</Link>
      </div>
    </aside>
  );
}
