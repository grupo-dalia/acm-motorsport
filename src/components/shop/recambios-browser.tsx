"use client";
import { useState } from "react";
import Link from "next/link";
import { QuerySync } from "@/components/ui/query-sync";
import { SparePartCard } from "@/components/shop/spare-part-card";
import type { PartBrand, PartCategory, PartVehicle, SparePart } from "@/content/recambios";
import { cn } from "@/lib/utils";

type Props = { partBrands: PartBrand[]; partVehicles: PartVehicle[]; partCategories: PartCategory[]; spareParts: SparePart[] };

/**
 * Filtro de /tienda/recambios por marca y modelo, en el navegador. Así la página es estática: leer `searchParams`
 * en el servidor la calculaba entera en cada visita. El HTML estático sale con el primer coche (Pajero III).
 */
export function RecambiosBrowser({ partBrands, partVehicles, partCategories, spareParts }: Props) {
  const [query, setQuery] = useState("");
  const sp = new URLSearchParams(query);
  const marca = partBrands.find((b) => b.slug === sp.get("marca"))?.slug;
  const vehicles = partVehicles.filter((v) => !marca || v.brand === marca);
  const coche = vehicles.find((v) => v.slug === sp.get("coche")) ?? vehicles[0]!;
  const parts = spareParts.filter((p) => p.vehicle === coche.slug);
  const href = (q: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries(q).filter((e): e is [string, string] => Boolean(e[1])));
    const s = p.toString();
    return s ? `/tienda/recambios?${s}` : "/tienda/recambios";
  };

  return (
    <>
      <QuerySync onChange={setQuery} />
      <nav aria-label="Marcas" className="flex flex-wrap gap-3 border-y border-line-dark py-5">
        <Link href={href({})} prefetch={false} scroll={false} className={chip(!marca)}>Todas</Link>
        {partBrands.map((b) => (
          <Link key={b.slug} href={href({ marca: b.slug })} prefetch={false} scroll={false} className={chip(marca === b.slug)} aria-current={marca === b.slug ? "true" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logotipo SVG de marca */}
            <img src={b.logo} alt="" className={cn("h-6 w-auto", b.slug === "lada" && "rounded bg-[#1d3fa6] px-1")} />
            {b.name}
          </Link>
        ))}
      </nav>

      <nav aria-label="Modelos" className="mt-5 flex flex-wrap gap-2">
        {vehicles.map((v) => (
          <Link key={v.slug} href={href({ marca, coche: v.slug })} prefetch={false} scroll={false} className={cn("rounded-[6px] border px-4 py-2", v.slug === coche.slug ? "border-ink bg-ink text-paper" : "border-line-dark hover:bg-mist")}>
            <span className="font-medium">{v.name}</span> <span className="opacity-60">{v.engine}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 t-small text-slate">
        <p>{parts.length} recambios para {coche.name} {coche.engine}</p>
        {coche.manual && <Link href={coche.manual} className="link-u text-ink">Abrir su manual de taller</Link>}
        <a href={coche.catalog} rel="sponsored noopener" target="_blank" className="link-u text-ink">Catálogo completo en Euro4x4parts</a>
      </div>

      {partCategories.map((c) => {
        const items = parts.filter((p) => p.category === c.slug);
        if (!items.length) return null;
        return (
          <section key={c.slug} className="mt-14" aria-label={c.name}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="t-title">{c.name}</h2>
              {c.manualPart && coche.manual && (
                <Link href={`${coche.manual}/${c.manualPart}`} className="t-small link-u">Cómo se cambia</Link>
              )}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
              {items.map((p) => <SparePartCard key={p.ref + p.category} part={p} />)}
            </div>
          </section>
        );
      })}

    </>
  );
}

function chip(active: boolean) {
  return cn("inline-flex h-11 items-center gap-2 rounded-full px-4 font-medium transition-colors", active ? "bg-ink text-paper" : "bg-mist text-ink hover:bg-ink/10");
}
