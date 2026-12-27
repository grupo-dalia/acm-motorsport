import { HoodiesPage, hoodiesMetadata } from "@/components/shop/pages/hoodies-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => hoodiesMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <HoodiesPage locale={await resolveLang(params)} />;
}
