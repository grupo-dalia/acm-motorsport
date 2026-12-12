import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { effectiveCommerceMode } from "@/lib/env";
import { href } from "@/i18n/config";
import { shopT } from "@/i18n/shop";
import { siteT } from "@/i18n/site";
import { langStaticParams, resolveLang, type LangParams } from "@/i18n/lang-params";

export const dynamicParams = false;
export const generateStaticParams = langStaticParams;
export const generateMetadata = async ({ params }: { params: LangParams }) => ({ title: shopT(await resolveLang(params)).checkout, robots: { index: false } });

export default async function Page({ params }: { params: LangParams }) {
  const locale = await resolveLang(params);
  const t = shopT(locale);
  return (
    <div className="on-paper min-h-[80vh]"><Container className="pb-24 pt-24 lg:pt-32">
      <Breadcrumbs home={{ label: siteT(locale).home, href: href(locale, "home") }} items={[{ label: t.cart, href: href(locale, "cart") }, { label: t.checkout, href: href(locale, "checkout") }]} />
      <h1 className="t-display mt-8">{t.checkout}</h1>
      <div className="mt-10"><CheckoutForm live={effectiveCommerceMode() === "live"} /></div>
    </Container></div>
  );
}
