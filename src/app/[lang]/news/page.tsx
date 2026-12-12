import { NewsIndexIntl, newsIndexMetadata } from "@/components/intl/news-index";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => newsIndexMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <NewsIndexIntl locale={await resolveLang(params)} />;
}
