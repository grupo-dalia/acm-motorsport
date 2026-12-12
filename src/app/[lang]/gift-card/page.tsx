import { GiftCardPage, giftCardMetadata } from "@/components/gift/gift-card-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => giftCardMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <GiftCardPage locale={await resolveLang(params)} />;
}
