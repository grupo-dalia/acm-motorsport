import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { GameCard } from "@/components/juego/game-card";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { localizeProduct } from "@/i18n/product";
import { campaignShareMetadata, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { href, languagesFor, ogLocale, sponsorshipHref, type Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";

export function homeMetadata(locale: Locale): Metadata {
  const t = siteT(locale);
  const base = pageMetadata({ title: t.homeTitle, description: t.homeDesc, path: href(locale, "home"), languages: languagesFor("home"), locale: ogLocale[locale] });
  const share = campaignShareMetadata({ title: t.homeTitle, description: t.homeDesc, url: absoluteUrl(href(locale, "home")) }, locale);
  return share ? { ...base, ...share } : base;
}

/** Portada de los idiomas distintos del español. */
export async function HomeIntl({ locale }: { locale: Locale }) {
  const t = siteT(locale);
  const products = (await catalog.listProducts()).filter((p) => p.featured).slice(0, 4).map((p) => localizeProduct(p, locale));
  const sections = [
    { href: href(locale, "shop"), title: t.nav.shop, text: t.secShop },
    { href: href(locale, "news"), title: t.nav.news, text: t.secNews },
    { href: sponsorshipHref(locale), title: t.nav.sponsorship, text: t.secSponsor },
  ];
  return (
    <>
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-midnight text-paper">
        <Image src="/media/patrocinio-hero.jpg" alt={t.heroAlt} fill priority unoptimized className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
        <Container className="pb-20 pt-40">
          <p className="t-small font-semibold uppercase tracking-[0.14em] text-racing">{t.homeKicker}</p>
          <h1 className="t-hero mt-4 max-w-[16ch]">{t.homeH1}</h1>
          <p className="t-lead mt-6 max-w-[52ch] text-steel">{t.homeLead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={href(locale, "shop")} className="inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-racing px-6 font-semibold text-paper hover:bg-racing-dark">{t.shopCta}</Link>
            <Link href={sponsorshipHref(locale)} className="inline-flex h-12 items-center rounded-[var(--radius-btn)] border border-paper/40 px-6 font-semibold hover:bg-paper/10">{t.sponsorCta}</Link>
          </div>
        </Container>
      </section>
      <section className="on-paper py-20 lg:py-28">
        <Container>
          <ul className="grid gap-4 md:grid-cols-3">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="block h-full rounded-[8px] bg-mist p-6 no-underline hover:bg-[#d9dfe8]">
                  <p className="t-title">{s.title} <span aria-hidden>→</span></p>
                  <p className="mt-3 text-slate">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
          <GameCard locale={locale} className="mt-4 min-h-[280px]" />
          {products.length > 0 && (
            <div className="mt-20">
              <h2 className="t-display">{t.bestSellers}</h2>
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                {products.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
              </div>
              <Link href={href(locale, "shop")} className="link-u mt-10 inline-block">{t.seeShop}</Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
