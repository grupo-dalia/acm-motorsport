"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { QuerySync } from "@/components/ui/query-sync";
import { categories, fulfillmentLabels, parseShopQuery, queryProducts, type FulfillmentType, type QueryableProduct, type ShopQuery } from "@/domain/catalog";
import { href as lhref, type Locale } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { cn } from "@/lib/utils";

export type ShopItem = QueryableProduct & { id: string; card: ReactNode };

/** Filtros, buscador y rejilla de la tienda, en el navegador. El HTML estático lleva todos los productos. */
export function ShopBrowser({ items, locale }: { items: ShopItem[]; locale: Locale }) {
  const t = shopT(locale);
  const root = lhref(locale, "shop");
  const [search, setSearch] = useState("");
  const query = parseShopQuery(new URLSearchParams(search));
  const products = queryProducts(items, query);
  const filtered = Boolean(query.q || query.categoria || query.tipo);
  const href = (patch: Partial<ShopQuery>) => {
    const params = new URLSearchParams();
    Object.entries({ ...query, ...patch }).forEach(([k, v]) => v && params.set(k, String(v)));
    const s = params.toString();
    return s ? `${root}?${s}` : root;
  };

  return (
    <>
      <QuerySync onChange={setSearch} />
      <div className="flex flex-col gap-4 border-y border-line-dark py-5">
        <nav aria-label={t.categoriesLabel} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex w-max gap-1">
            <li><Link href={href({ categoria: undefined })} prefetch={false} scroll={false} className={chip(!query.categoria)}>{t.all}</Link></li>
            {categories.map((c) => (
              <li key={c.slug}><Link href={href({ categoria: c.slug })} prefetch={false} scroll={false} className={chip(query.categoria === c.slug)} aria-current={query.categoria === c.slug ? "true" : undefined}>{t.categories[c.slug] ?? c.name}</Link></li>
            ))}
          </ul>
        </nav>
        {/* `key`: al cambiar los filtros de la URL, los campos se rellenan con los valores nuevos. */}
        <form key={search} action={root} method="get" role="search" className="flex flex-wrap items-center gap-2">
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
        {filtered && <Link href={root} prefetch={false} scroll={false} className="link-u text-ink">{t.clearFilters}</Link>}
      </div>

      {products.length === 0 ? (
        <div className="py-24">
          <p className="t-title">{t.noResults}</p>
          <p className="mt-3 text-slate">{t.noResultsHint} <Link href={root} prefetch={false} scroll={false} className="link-u text-ink">{t.seeAll}</Link>.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
          {products.map((p) => <div key={p.id} className="min-w-0">{p.card}</div>)}
        </div>
      )}
    </>
  );
}

function chip(active: boolean) {
  return cn("inline-flex h-10 items-center rounded-full px-4 font-medium transition-colors", active ? "bg-ink text-paper" : "text-slate hover:bg-mist hover:text-ink");
}
