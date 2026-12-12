import { HomeIntl, homeMetadata } from "@/components/intl/home-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => homeMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <HomeIntl locale={await resolveLang(params)} />;
}
