import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/news/article-card";
import { getArticles } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";

export function newsIndexMetadata(locale: Locale): Metadata {
  const t = siteT(locale);
  return pageMetadata({ title: t.newsTitle, description: t.newsDesc, path: href(locale, "news"), languages: languagesFor("news"), locale: ogLocale[locale] });
}

export async function NewsIndexIntl({ locale }: { locale: Locale }) {
  const t = siteT(locale);
  const articles = await getArticles(locale);
  return (
    <>
      <PageHero tone="paper" title={t.news} lead={t.newsLead} crumbs={[{ label: t.news, href: href(locale, "news") }]} home={{ label: t.home, href: href(locale, "home") }} />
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
