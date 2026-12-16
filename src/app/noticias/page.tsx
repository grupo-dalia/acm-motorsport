import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ReyesStrip } from "@/components/navidad/reyes-strip";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/news/article-card";
import { NewsFilter } from "@/components/news/news-filter";
import { getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Noticias y guías", description: "Crónicas de Objetivo Dakar, actualidad del rally raid y guías de taller, overland y equipamiento por Andrés Cubero Moreno.", path: "/noticias" }),
  alternates: { canonical: "/noticias", types: { "application/rss+xml": "/noticias/rss.xml" } },
};

/** Estática a propósito: el filtro por categoría va en el navegador (ver NewsFilter). No leer `searchParams` aquí. */
export default async function NewsPage() {
  const all = await getArticles();
  const isLead = (slug: string, category: string) => all[0]?.slug === slug || all.find((a) => a.category === category)?.slug === slug;

  return (
    <>
      <PageHero tone="paper" title="Noticias y guías" lead="Crónicas del proyecto, actualidad del rally raid y lo que aprendemos en el taller." crumbs={[{ label: "Noticias", href: "/noticias" }]} />
      <section className="on-paper pb-24 lg:pb-36">
        <Container>
          <ReyesStrip className="mb-10" />
          <NewsFilter
            items={all.map((a) => ({
              slug: a.slug,
              category: a.category,
              card: <ArticleCard a={a} headingLevel={2} className="py-6" />,
              lead: isLead(a.slug, a.category) ? <ArticleCard a={a} large headingLevel={2} className="mt-12" /> : null,
            }))}
          />
        </Container>
      </section>
    </>
  );
}
