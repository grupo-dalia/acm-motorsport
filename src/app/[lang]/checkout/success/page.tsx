import { SuccessPage, successMetadata, type SuccessSP } from "@/components/shop/pages/success-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => successMetadata(await resolveLang(params));

export default async function Page({ params, searchParams }: { params: LangParams; searchParams: SuccessSP }) {
  return <SuccessPage searchParams={searchParams} locale={await resolveLang(params)} />;
}
