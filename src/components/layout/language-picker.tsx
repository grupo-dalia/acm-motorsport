"use client";

import { useEffect, useRef, useState } from "react";
import { localeNames, locales, switchPath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Banderas en SVG (los emojis de bandera no se ven en Windows). Todas en caja 3:2. */
export function Flag({ locale, className }: { locale: Locale; className?: string }) {
  const common = { viewBox: "0 0 60 40", preserveAspectRatio: "none", "aria-hidden": true, className: cn("h-[14px] w-[21px] shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0/0.15)]", className) } as const;
  switch (locale) {
    case "es":
      return <svg {...common}><rect width="60" height="40" fill="#c60b1e" /><rect y="10" width="60" height="20" fill="#ffc400" /></svg>;
    case "en":
      return (
        <svg {...common}>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
          <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
          <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="7" />
        </svg>
      );
    case "pt":
      return <svg {...common}><rect width="60" height="40" fill="#da291c" /><rect width="24" height="40" fill="#046a38" /><circle cx="24" cy="20" r="7" fill="#ffe900" /><circle cx="24" cy="20" r="4.5" fill="#da291c" /></svg>;
    case "fr":
      return <svg {...common}><rect width="60" height="40" fill="#fff" /><rect width="20" height="40" fill="#002395" /><rect x="40" width="20" height="40" fill="#ed2939" /></svg>;
    case "it":
      return <svg {...common}><rect width="60" height="40" fill="#fff" /><rect width="20" height="40" fill="#009246" /><rect x="40" width="20" height="40" fill="#ce2b37" /></svg>;
    case "de":
      return <svg {...common}><rect width="60" height="14" fill="#000" /><rect y="13" width="60" height="14" fill="#dd0000" /><rect y="26.5" width="60" height="13.5" fill="#ffce00" /></svg>;
  }
}

/** Va a la versión de la página en ese idioma (hreflang) o, si no la declara, a la ruta equivalente. */
export function goToLocale(l: Locale, pathname: string) {
  const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${l}"]`)?.href;
  window.location.assign(alt ? new URL(alt).pathname : switchPath(pathname, l));
}

export function LanguagePicker({ locale, pathname }: { locale: Locale; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Idioma / Language: ${localeNames[locale]}`}
        className="flex h-10 items-center gap-1.5 px-2 text-[0.85rem] font-semibold uppercase opacity-90 hover:opacity-100"
      >
        <Flag locale={locale} />
        <span>{locale}</span>
        <svg viewBox="0 0 10 6" aria-hidden className={cn("h-1.5 w-2.5 transition-transform", open && "rotate-180")}><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      {open && (
        <ul role="listbox" aria-label="Idioma / Language" className="absolute right-0 top-full z-[60] mt-1 min-w-[170px] overflow-hidden rounded-md bg-paper py-1 text-ink shadow-[0_8px_30px_rgb(8_10_15/0.18)]">
          {locales.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <button
                type="button"
                lang={l}
                onClick={() => { setOpen(false); if (l !== locale) goToLocale(l, pathname); }}
                className={cn("flex w-full items-center gap-3 px-4 py-2.5 text-left text-[0.95rem] hover:bg-ink/5", l === locale && "font-semibold")}
              >
                <Flag locale={l} />
                <span className="flex-1">{localeNames[l]}</span>
                {l === locale && <span aria-hidden className="text-racing">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
