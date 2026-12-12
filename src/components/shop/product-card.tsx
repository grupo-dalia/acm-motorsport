import Link from "next/link";
import type { Product } from "@/domain/catalog";
import { fulfillmentLabels } from "@/domain/catalog";
import { ProductVisual } from "./product-visual";
import { formatPrice } from "@/lib/format";
import { Tilt } from "@/components/ui/tilt";
import { href, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";

export function ProductCard({ product, headingLevel = 3, locale = "es" }: { product: Product; priority?: boolean; headingLevel?: 2 | 3; locale?: Locale }) {
  const t = shopT(locale);
  const first = product.colors[0];
  const soldOut = product.fulfillment !== "affiliate" && !product.variants.some((v) => v.available);
  return (
    <article className="group relative min-w-0">
      <Link href={href(locale, "shop", `/${product.slug}`)} className="block">
            <Tilt className="overflow-hidden rounded-[6px] shadow-[0_1px_2px_rgb(8_10_15/0.06)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-16px_rgb(8_10_15/0.35)]">
        <ProductVisual product={product} colorId={first?.id} className="aspect-[4/5]" />
      </Tilt>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        {headingLevel === 2 ? <h2 className="font-medium">{product.name}</h2> : <h3 className="font-medium">{product.name}</h3>}
        <p className="flex flex-wrap items-baseline gap-x-2 tnum sm:shrink-0 sm:justify-end">
          {product.fulfillment === "affiliate" ? t.externalShop : (
            <>
              {product.compareAtCents ? <s className="opacity-60">{formatPrice(product.compareAtCents, locale)}</s> : null}
              <span className={product.compareAtCents ? "text-racing font-semibold" : undefined}>{formatPrice(product.priceCents, locale)}</span>
            </>
          )}
        </p>
      </div>
      <p className="mt-1 t-small opacity-60">
        {soldOut ? t.soldOut : (t.fulfillment[product.fulfillment] ?? fulfillmentLabels[product.fulfillment]).short}
        {product.colors.length > 1 && ` · ${t.colors(product.colors.length)}`}
      </p>
      </Link>
    </article>
  );
}
