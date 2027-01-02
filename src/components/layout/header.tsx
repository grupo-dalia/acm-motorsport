"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { Logo } from "./logo";
import { mainNav, site } from "@/content/site";
import { siteT } from "@/i18n/site";
import { shopT } from "@/i18n/shop";
import { href, manualsHref, sponsorshipHref } from "@/i18n/config";
import { localeFromPath, localeNames, locales } from "@/i18n/config";
import { Flag, LanguagePicker, goToLocale } from "./language-picker";
import { useCart } from "@/components/shop/cart-provider";
import { cn } from "@/lib/utils";
import { announcement as bannerFor, announcementHref as bannerHrefFor, announcementShort as bannerShortFor, campaignBannerIntl, campaignBannerIntlShort } from "@/content/pricing";

const noSubscribe = () => () => {};

/** Páginas cuya cabecera arranca sobre fondo claro */
const LIGHT_TOP = ["/tienda", "/carrito", "/checkout", "/legal", "/contacto", "/noticias", "/admin", "/en/shop", "/en/cart", "/en/checkout", "/en/news", "/tarjeta-regalo"];

export function Header({ announcement: initialBanner, announcementShort: initialBannerShort, announcementHref: initialBannerHref = "/tienda" }: { announcement?: string | null; announcementShort?: string | null; announcementHref?: string }) {
  const pathname = usePathname();
  // La barra depende de la fecha (cuenta atrás de Reyes, última hora…). Las páginas estáticas la traen
  // congelada del día del build, así que se recalcula con la fecha real del visitante al montar.
  const announcement = useSyncExternalStore(noSubscribe, () => bannerFor(), () => initialBanner ?? null);
  const announcementShort = useSyncExternalStore(noSubscribe, () => bannerShortFor(), () => initialBannerShort ?? initialBanner ?? null);
  const announcementHref = useSyncExternalStore(noSubscribe, () => bannerHrefFor(), () => initialBannerHref);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, hydrated, setOpen } = useCart();
  const locale = localeFromPath(pathname);
  const st = siteT(locale);
  // En los otros idiomas solo sale la barra de una campaña traducida (Reyes y el envío gratis son de España).
  const intlBanner = useSyncExternalStore(noSubscribe, () => campaignBannerIntl(locale), () => null);
  const intlBannerShort = useSyncExternalStore(noSubscribe, () => campaignBannerIntlShort(locale), () => null);
  const nav = locale === "es" ? mainNav : [
    { label: st.nav.shop, href: href(locale, "shop"), description: st.navDesc.shop },
    { label: st.nav.news, href: href(locale, "news"), description: st.navDesc.news },
    { label: st.nav.sponsorship, href: sponsorshipHref(locale), description: st.navDesc.sponsorship },
    { label: st.nav.manuals, href: manualsHref(locale), description: st.navDesc.manuals },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const barePath = locale === "es" ? pathname : pathname.slice(locale.length + 1) || "/";
  const lightTop = LIGHT_TOP.some((p) => pathname.startsWith(p)) || ["/shop", "/cart", "/checkout", "/news", "/gift-card"].some((p) => barePath.startsWith(p));
  const solid = scrolled || menuOpen;
  const light = lightTop && !menuOpen;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300",
        light ? "text-ink" : "text-paper",
        solid && (light ? "bg-paper/92 shadow-[0_1px_0_rgb(8_10_15/0.08)] backdrop-blur-md" : "bg-midnight/92 shadow-[0_1px_0_rgb(245_247_250/0.08)] backdrop-blur-md"),
      )}
    >
      {announcement && !scrolled && !menuOpen && locale === "es" ? (
        <Link href={announcementHref} className="block bg-racing px-4 py-1.5 text-center text-xs font-semibold text-paper hover:bg-racing-dark sm:text-sm">
          <BannerText long={announcement} short={announcementShort} /> <span aria-hidden>→</span>
        </Link>
      ) : null}
      {intlBanner && !scrolled && !menuOpen ? (
        <Link href={href(locale, "shop")} className="block bg-racing px-4 py-1.5 text-center text-xs font-semibold text-paper hover:bg-racing-dark sm:text-sm">
          <BannerText long={intlBanner} short={intlBannerShort} /> <span aria-hidden>→</span>
        </Link>
      ) : null}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[76px] lg:px-12">
        <Logo href={href(locale, "home")} />
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-9">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={cn("whitespace-nowrap text-[0.95rem] font-medium transition-opacity", active ? "opacity-100" : "opacity-70 hover:opacity-100")}>
                    {item.label}
                    <span className={cn("mt-1 block h-px bg-current transition-transform duration-300", active ? "scale-x-100" : "scale-x-0")} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguagePicker locale={locale} pathname={pathname} />
          <button type="button" onClick={() => setOpen(true)} className="flex h-10 items-center gap-2 px-2 text-[0.95rem] font-medium">
            <ShoppingBag aria-hidden className="size-5 sm:hidden" />
            <span className="max-sm:sr-only">{locale === "es" ? "Cesta" : shopT(locale).cart}</span>
            <span className={cn("grid size-6 place-items-center rounded-full text-[0.75rem] tnum", hydrated && count > 0 ? "bg-racing text-paper" : "bg-current/12")}>{hydrated ? count : 0}</span>
            <span className="sr-only">{st.items}</span>
          </button>
          <button
            type="button"
            className="flex h-10 items-center px-2 text-[0.95rem] font-medium xl:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? shopT(locale).close : st.menu}
          </button>
        </div>
      </div>

    </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-x-0 bottom-0 top-16 z-[49] overflow-y-auto bg-midnight text-paper xl:hidden">
            <nav aria-label="Menú móvil" className="flex min-h-full flex-col justify-between px-5 pb-10 pt-6 sm:px-8">
              <ul>
                {nav.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={item.href} className="block border-b border-line py-4">
                      <span className="t-title block">{item.label}</span>
                      {item.description && <span className="t-small text-steel">{item.description}</span>}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10">
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {locales.map((l) => (
                    <li key={l}>
                      <button type="button" lang={l} onClick={() => l !== locale && goToLocale(l, pathname)} aria-current={l === locale ? "true" : undefined} className={cn("flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left", l === locale ? "border-paper/60 bg-paper/10 font-semibold" : "border-line")}>
                        <Flag locale={l} />
                        <span>{localeNames[l]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 t-small text-steel">{site.handle}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** En móvil, la versión de una línea; desde sm, la larga. La cabecera es fija y las páginas solo dejan sitio para una línea. */
function BannerText({ long, short }: { long: string; short: string | null }) {
  if (!short || short === long) return <>{long}</>;
  return (
    <>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{long}</span>
    </>
  );
}
