import { Tees4x4Page, tees4x4Metadata } from "@/components/shop/pages/tees-4x4-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => tees4x4Metadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <Tees4x4Page locale={await resolveLang(params)} />;
}
