import { ShopPage, shopMetadata } from "@/components/shop/pages/shop-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => shopMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <ShopPage locale={await resolveLang(params)} />;
}
