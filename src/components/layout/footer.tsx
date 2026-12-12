"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/use-locale";
import { Logo } from "./logo";
import { legalNav, mainNav, mainNavEn, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { CookiePrefsButton } from "@/components/consent/cookie-consent";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function Footer() {
  const year = new Date().getFullYear();
  const locale = useLocale();
  const es = locale === "es";
  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <h2 className="t-title max-w-[18ch]">{es ? "Únete al Club ACM." : "Join the ACM Club."}</h2>
          <p className="mt-4 max-w-md text-steel">{es ? "Un 10 % en tu primer pedido, ofertas solo para el club, camisetas nuevas antes que nadie y el camino a Dakar desde dentro. Un correo cuando hay algo que contar." : "10% off your first order, club-only deals, new designs before anyone else and the road to Dakar from the inside. One email when there is something to tell."}</p>
          <NewsletterForm className="mt-8 max-w-lg" cta={es ? "Quiero mi 10 %" : "Get my 10%"} />
        </div>
        <nav aria-label="Secciones" className="lg:col-span-2 lg:col-start-8">
          <ul className="space-y-3">
            {(es ? mainNav : mainNavEn).map((i) => <li key={i.href}><Link href={i.href} className="hover:underline">{i.label}</Link></li>)}
            <li><Link href="/contacto" className="hover:underline">{es ? "Contacto" : "Contact"}</Link></li>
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
