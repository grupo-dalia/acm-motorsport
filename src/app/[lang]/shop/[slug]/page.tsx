import { ProductPage, productMetadata, productStaticParams } from "@/components/shop/pages/product-page";
import { dynamicLocales, resolveLang } from "@/i18n/lang-params";

type P = Promise<{ lang: string; slug: string }>;
export const dynamicParams = false;
export async function generateStaticParams() {
  const slugs = await productStaticParams();
  return dynamicLocales.flatMap((lang) => slugs.map((s) => ({ lang, slug: s.slug })));
}
export const generateMetadata = async ({ params }: { params: P }) => productMetadata(params, await resolveLang(params));

export default async function Page({ params }: { params: P }) {
  return <ProductPage params={params} locale={await resolveLang(params)} />;
}
