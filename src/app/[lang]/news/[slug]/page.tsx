import { ArticlePage, articleMetadata, articleStaticParams } from "@/components/news/article-page";
import { dynamicLocales, resolveLang } from "@/i18n/lang-params";

type P = Promise<{ lang: string; slug: string }>;
export const dynamicParams = false;
export async function generateStaticParams() {
  const out: { lang: string; slug: string }[] = [];
  for (const lang of dynamicLocales) for (const a of await articleStaticParams(lang)) out.push({ lang, slug: a.slug });
  return out;
}
export const generateMetadata = async ({ params }: { params: P }) => articleMetadata(params, await resolveLang(params));

export default async function Page({ params }: { params: P }) {
  return <ArticlePage params={params} locale={await resolveLang(params)} />;
}
