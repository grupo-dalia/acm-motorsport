import { StarlinkPage, starlinkMetadata } from "@/components/starlink/starlink-page";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => starlinkMetadata(await resolveLang(params));

export default async function Page({ params }: { params: LangParams }) {
  return <StarlinkPage locale={await resolveLang(params)} />;
}
