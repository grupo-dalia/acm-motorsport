"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { QuerySync } from "@/components/ui/query-sync";
import { newsCategories } from "@/lib/news-categories";
import { cn } from "@/lib/utils";

export type NewsItem = { slug: string; category: string; card: ReactNode; /** Solo el primero de cada vista: la tarjeta grande. */ lead: ReactNode };

/** Listado de /noticias con filtro por categoría en el navegador. El HTML estático lleva todos los artículos. */
export function NewsFilter({ items }: { items: NewsItem[] }) {
  const [query, setQuery] = useState("");
  const wanted = new URLSearchParams(query).get("categoria");
  const cat = wanted && Object.hasOwn(newsCategories, wanted) ? wanted : null;
  const [lead, ...rest] = cat ? items.filter((a) => a.category === cat) : items;

  return (
    <>
      <QuerySync onChange={setQuery} />
      <nav aria-label="Categorías" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex w-max gap-1">
          <li><Link href="/noticias" prefetch={false} scroll={false} className={chip(!cat)}>Todo</Link></li>
          {Object.entries(newsCategories).map(([k, v]) => (
            <li key={k}><Link href={`/noticias?categoria=${k}`} prefetch={false} scroll={false} className={chip(cat === k)}>{v}</Link></li>
          ))}
        </ul>
      </nav>
      {!lead ? (
        <p className="mt-16 t-title">Todavía no hay artículos en esta categoría.</p>
      ) : (
        <>
          <div key={lead.slug}>{lead.lead ?? lead.card}</div>
          <div className="mt-10 grid gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => <div key={a.slug}>{a.card}</div>)}
          </div>
        </>
      )}
    </>
  );
}

function chip(active: boolean) {
  return cn("inline-flex h-10 items-center rounded-full px-4 font-medium transition-colors", active ? "bg-ink text-paper" : "text-slate hover:bg-mist hover:text-ink");
}
