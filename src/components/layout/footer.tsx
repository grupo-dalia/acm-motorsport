"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/use-locale";
import { Logo } from "./logo";
import { legalNav, mainNav, site } from "@/content/site";
import { siteT } from "@/i18n/site";
import { href, manualsHref, sponsorshipHref, type Locale } from "@/i18n/config";
import { Container } from "@/components/ui/container";
import { CookiePrefsButton } from "@/components/consent/cookie-consent";
import { NewsletterForm } from "@/components/forms/newsletter-form";

/** Enlaces del pie a las colecciones (enlazado interno en todas las páginas). Nombres como en src/i18n/tees-4x4.ts y hoodies.ts. */
const collections: Record<Locale, { tees: string; hoodies: string }> = {
  es: { tees: "Camisetas 4x4", hoodies: "Sudaderas" },
  en: { tees: "4x4 T-shirts", hoodies: "Hoodies" },
  pt: { tees: "T-shirts 4x4", hoodies: "Sweatshirts" },
  fr: { tees: "T-shirts 4x4", hoodies: "Sweats" },
  it: { tees: "Magliette 4x4", hoodies: "Felpe" },
  de: { tees: "4x4 T-Shirts", hoodies: "Hoodies" },
};

export function Footer() {
  const year = new Date().getFullYear();
  const locale = useLocale();
  const es = locale === "es";
  const st = siteT(locale);
  const nav = es ? mainNav : [{ label: st.nav.shop, href: href(locale, "shop") }, { label: st.nav.news, href: href(locale, "news") }, { label: st.nav.sponsorship, href: sponsorshipHref(locale) }, { label: st.nav.manuals, href: manualsHref(locale) }];
  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <h2 className="t-title max-w-[18ch]">{st.clubTitle}</h2>
          <p className="mt-4 max-w-md text-steel">{st.clubText}</p>
          <NewsletterForm className="mt-8 max-w-lg" cta={st.clubCta} />
        </div>
        <nav aria-label="Secciones" className="lg:col-span-2 lg:col-start-8">
          <ul className="space-y-3">
            {nav.map((i) => <li key={i.href}><Link href={i.href} className="hover:underline">{i.label}</Link></li>)}
            <li><Link href={href(locale, "tees4x4")} className="hover:underline">{collections[locale].tees}</Link></li>
            <li><Link href={href(locale, "hoodies")} className="hover:underline">{collections[locale].hoodies}</Link></li>
            <li><Link href="/contacto" className="hover:underline">{st.contact}</Link></li>
          </ul>
        </nav>
        <div className="lg:col-span-2">
          <ul className="space-y-3">
            {site.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>)}
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 t-small text-steel">
            {legalNav.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-paper">{i.label}</Link></li>)}
            <li><CookiePrefsButton className="hover:text-paper" /></li>
          </ul>
          <p className="t-small text-steel">© {year} {site.legalOwner}</p>
        </Container>
      </div>
    </footer>
  );
}
