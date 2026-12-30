import { GiftsPage, giftsMetadata } from "@/components/shop/pages/gifts-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => giftsMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <GiftsPage locale={await resolveLang(params)} />;
}
