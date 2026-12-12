import Link from "next/link";
import { catalog } from "@/integrations/commerce";
import { ProductVisual } from "@/components/shop/product-visual";
import { formatPrice } from "@/lib/format";
import { localizeProduct } from "@/i18n/product";

/** Producto de la tienda insertado en un artículo: el puente entre el tráfico y la venta. */
export async function ProductInline({ slug, locale = "es" }: { slug: string; locale?: "es" | "en" }) {
  const raw = await catalog.getProductBySlug(slug);
  if (!raw) return null;
  const p = localizeProduct(raw, locale);
  const en = locale === "en";
  const color = p.colors[0];
  return (
    <aside className="my-10 grid grid-cols-[96px_1fr] items-center gap-5 rounded-[8px] border border-line-dark p-4 text-ink sm:grid-cols-[120px_1fr]" aria-label={`${en ? "Product" : "Producto"}: ${p.name}`}>
      <ProductVisual product={p} colorId={color?.id} sizes="160px" className="aspect-square rounded-[4px]" showDemoTag={false} />
      <div className="text-base">
        <p className="t-small text-slate">{en ? "From the team shop" : "De la tienda del equipo"}</p>
        <p className="t-sub mt-1">{p.name}</p>
        <p className="mt-1 text-slate">{p.tagline}</p>
        <Link href={en ? `/en/shop/${p.slug}` : `/tienda/${p.slug}`} className="mt-3 inline-block font-medium">{p.fulfillment === "affiliate" ? (en ? "See product" : "Ver producto") : `${en ? "Buy" : "Comprar"} · ${formatPrice(p.priceCents, locale)}`}</Link>
      </div>
    </aside>
  );
}
