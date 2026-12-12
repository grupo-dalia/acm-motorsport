import Link from "next/link";
import { catalog } from "@/integrations/commerce";
import { ProductCard } from "@/components/shop/product-card";
import { ButtonLink } from "@/components/ui/button";
import { productsForArticle } from "@/content/article-products";
import { activeShippingPromo, christmas } from "@/content/pricing";
import type { Product } from "@/domain/catalog";
import { localizeProduct } from "@/i18n/product";

/**
 * Cierre de artículos y guías: dos camisetas que pegan con el tema, sin gritar.
 * En Navidad cambia el titular y lleva a la página de regalos.
 */
export async function ShopPick({ article, className, locale = "es" }: { article: { slug: string; category: string; tags: string[]; collection?: string }; className?: string; locale?: "es" | "en" }) {
  const all = await catalog.listProducts().catch(() => [] as Product[]);
  const items = productsForArticle(article)
    .map((s) => all.find((p) => p.slug === s && p.fulfillment !== "affiliate"))
    .filter(Boolean) as Product[];
  if (!items.length) return null;
  const now = new Date();
  const xmas = locale === "es" && activeShippingPromo(now) && now <= new Date(christmas.reyesBy);
  const en = locale === "en";

  return (
    <section className={`rounded-[8px] bg-mist p-6 sm:p-8 ${className ?? ""}`} aria-labelledby="shop-pick">
      <div className="grid gap-8 sm:grid-cols-[1fr_1.4fr] sm:items-center">
        <div>
          <p className="t-small uppercase tracking-[0.14em] text-racing">{en ? "From the team shop" : xmas ? "Para regalar" : "De la tienda del equipo"}</p>
          <h2 id="shop-pick" className="t-title mt-2">{en ? "Found it useful? Wear it." : xmas ? "Si sabes a quién le pega esto, ya tienes regalo" : "Si te ha servido, llévatelo puesto"}</h2>
          <p className="mt-3 text-slate">
            {en ? "Designed by us, printed on demand and shipped worldwide. Every order pushes our 1989 Pajero a little closer to the Dakar." : xmas ? "Envío gratis hasta Reyes. Cada camiseta se imprime para ti y cada pedido empuja el Pajero un poco más cerca del Dakar." : "Diseñadas por nosotros e impresas para cada pedido. Cada una empuja el Pajero un poco más cerca del Dakar."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <ButtonLink href={en ? "/en/shop" : xmas ? "/navidad" : "/tienda"}>{en ? "Visit the shop" : xmas ? "Ver regalos" : "Ver la tienda"}</ButtonLink>
            <Link href={en ? "/en/sponsorship" : "/objetivo-dakar"} className="link-u">{en ? "The road to Dakar" : "El camino al Dakar"}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {items.slice(0, 2).map((p) => <ProductCard key={p.id} product={localizeProduct(p, locale)} locale={locale} />)}
        </div>
      </div>
    </section>
  );
}
