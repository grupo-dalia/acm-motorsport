import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/news/article-card";
import { getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides and news: Starlink, Dakar and classic 4x4",
  description: "Hands-on guides from a rally team: installing Starlink Mini in a car, how to watch the Dakar, and classic 4x4 know-how from our 1989 Mitsubishi Pajero.",
  path: "/en/news",
  languages: { es: "/noticias", en: "/en/news", "x-default": "/en/news" },
  locale: "en_US",
});

export default async function NewsEn() {
  const articles = await getArticles("en");
  return (
    <>
      <PageHero tone="paper" title="Guides and news" lead="What we learn racing a 1989 Pajero towards the Dakar: Starlink on the road, rally raid and classic 4x4 mechanics." crumbs={[{ label: "News", href: "/en/news" }]} home={{ label: "Home", href: "/en" }} />
      <section className="on-paper pb-24 lg:pb-36">
        <Container>
          <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => <ArticleCard key={a.slug} a={a} className="py-8" headingLevel={2} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
