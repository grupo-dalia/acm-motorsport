import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import type { Product } from "@/domain/catalog";
import { raceStages, trainingStage } from "@/domain/juego/stages";
import { getArticles } from "@/lib/news";
import { JsonLd, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { href, languagesFor, ogLocale, type Locale } from "@/i18n/config";
import { gameT } from "@/i18n/juego";
import { localizeProduct } from "@/i18n/product";
import { siteT } from "@/i18n/site";
import { Lobby } from "./lobby";

const GUIDE = "como-leer-un-roadbook-dakar";

export function gameMetadata(locale: Locale): Metadata {
  const t = gameT(locale);
  return pageMetadata({ title: t.seoTitle, description: t.seoDescription, path: href(locale, "game"), image: `/juego/compartir-${locale}.jpg`, languages: languagesFor("game"), locale: ogLocale[locale] });
}

/** Página del juego en los seis idiomas. Estática: la etapa de hoy la decide el navegador con la fecha de Madrid. */
export async function GamePage({ locale }: { locale: Locale }) {
  const t = gameT(locale);
  const all = await catalog.listProducts().catch(() => [] as Product[]);
  // Camisetas que puede pedir alguna etapa; si no hay ninguna (catálogo de demo), la primera destacada.
  const wanted = new Set([...raceStages, ...Array.from({ length: 6 }, (_, i) => trainingStage(`2027-02-0${i + 1}`))].flatMap((s) => s.products));
  const matching = all.filter((p) => wanted.has(p.slug) && p.fulfillment !== "affiliate");
  const shown = matching.length ? matching : all.filter((p) => p.fulfillment !== "affiliate").slice(0, 1);
  const products: Record<string, ReactNode> = Object.fromEntries(shown.map((p) => [p.slug, <ProductCard key={p.id} product={localizeProduct(p, locale)} locale={locale} />]));
  const guide = (await getArticles(locale)).find((a) => (locale === "es" ? a.slug === GUIDE : a.translationOf === GUIDE));
  const guideHref = guide ? href(locale, "news", `/${guide.slug}`) : null;
  const path = href(locale, "game");
  const crumbs = [{ label: t.crumb, href: path }];
  const home = locale === "es" ? undefined : { label: siteT(locale).home, href: href(locale, "home") };
  const lobby = { locale, t, path, shopHref: href(locale, "shop"), guideHref, products };

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={{ ...faqLd(t.faqs), inLanguage: locale }} />
      <JsonLd
        data={{
          "@context": "https://schema.org", "@type": "VideoGame", name: t.crumb, description: t.seoDescription, url: absoluteUrl(path), image: absoluteUrl(`/juego/compartir-${locale}.jpg`),
          inLanguage: locale, genre: "Rally raid", gamePlatform: "Web browser", applicationCategory: "Game", operatingSystem: "Any", isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-midnight">
        <Image src="/juego/portada.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[60%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/20 lg:bg-gradient-to-r lg:to-transparent" />
        <Container className="pb-14 pt-28 lg:pb-20">
          <Breadcrumbs items={crumbs} home={home} />
          <h1 className="t-hero mt-8 max-w-[10ch]">{t.title}</h1>
          <p className="t-lead mt-5 max-w-[40ch] text-paper/85">{t.lead}</p>
          <Lobby {...lobby} part="today" />
        </Container>
      </section>

      <section className="on-paper">
        <Container className="py-20 lg:py-28">
          <h2 className="t-display">{t.howTitle}</h2>
          <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {t.steps.map((s) => (
              <li key={s.title} className="border-t border-line-dark pt-5"><h3 className="t-sub">{s.title}</h3><p className="mt-2 max-w-[56ch] text-lg text-slate">{s.text}</p></li>
            ))}
          </ol>
          {guideHref && (
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[8px] bg-mist p-6 sm:p-8">
              <p className="max-w-[52ch] flex-1 basis-72 text-lg">{t.guideText}</p>
              <ButtonLink href={guideHref} variant="dark">{t.guideCta}</ButtonLink>
            </div>
          )}
        </Container>
      </section>

      <section className="on-paper border-t border-line-dark">
        <Container className="py-20 lg:py-28">
          <h2 className="t-display">{t.stagesTitle}</h2>
          <p className="mt-4 max-w-[62ch] text-lg text-slate">{t.stagesLead}</p>
          <div className="max-w-[860px]"><Lobby {...lobby} part="list" /></div>
        </Container>
      </section>

      <section className="bg-midnight">
        <Container className="py-20 lg:py-28">
          <h2 className="t-display">{t.faqTitle}</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {t.faqs.map((f) => <div key={f.q}><dt className="t-title">{f.q}</dt><dd className="mt-3 text-lg opacity-75">{f.a}</dd></div>)}
          </dl>
        </Container>
      </section>
    </>
  );
}
