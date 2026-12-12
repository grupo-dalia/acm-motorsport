import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { GiftCardMaker } from "./gift-card";
import { giftCardT } from "@/i18n/gift-card";
import { siteT } from "@/i18n/site";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";

export function giftCardMetadata(locale: Locale): Metadata {
  const t = giftCardT(locale);
  return pageMetadata({ title: t.seoTitle, description: t.seoDescription, path: href(locale, "giftCard"), languages: languagesFor("giftCard"), locale: ogLocale[locale] });
}

/** Página de la tarjeta regalo imprimible, igual en los seis idiomas. */
export function GiftCardPage({ locale }: { locale: Locale }) {
  const t = giftCardT(locale);
  const st = siteT(locale);
  const crumbs = [{ label: t.crumb, href: href(locale, "giftCard") }];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <div className="gift-noprint">
        <PageHero tone="paper" title={t.title} lead={t.lead} crumbs={crumbs} home={locale === "es" ? undefined : { label: st.home, href: href(locale, "home") }} />
      </div>
      <section className="on-paper pb-20 lg:pb-28">
        <Container>
          <GiftCardMaker locale={locale} />
          <div className="gift-noprint mt-16 max-w-[70ch]">
            <h2 className="t-title">{t.howTitle}</h2>
            <ol className="mt-4 grid list-decimal gap-3 pl-5 text-lg text-slate">
              {t.how.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
