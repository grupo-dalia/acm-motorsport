import type { Locale } from "@/i18n/config";
import { siteT } from "@/i18n/site";
import { affiliateById } from "@/content/affiliates";
import { href } from "@/i18n/config";
import Link from "next/link";

/** Bloque de afiliado dentro de un artículo. Siempre con divulgación visible. */
export function AffiliateBox({ id, locale = "es" }: { id: string; locale?: Locale }) {
  const base = affiliateById(id);
  if (!base) return null;
  const t = siteT(locale);
  const a = locale !== "es" && id === "starlink" ? { ...base, pitch: t.starlinkPitch, cta: t.starlinkCta } : base;
  return (
    <aside className="my-10 rounded-[8px] bg-mist p-6 text-ink sm:p-8" aria-label={`${t.recommendation}: ${a.name}`}>
      <p className="t-small text-slate">{t.affNote}</p>
      <p className="t-title mt-3">{a.name}</p>
      <p className="mt-2 max-w-[56ch] text-base text-slate">{a.pitch}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5 text-base">
        {a.url ? (
          <a href={`/go/${a.id}`} rel="sponsored nofollow" className="inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-racing px-6 font-medium text-paper no-underline hover:bg-racing-dark">{a.cta}</a>
        ) : (
          <span className="t-small text-slate">Enlace pendiente de configurar</span>
        )}
        {id === "starlink" && <Link href={href(locale, "starlink")} className="link-u">{t.starlinkMore}</Link>}
        {a.code && <span>{t.code} <strong className="tracking-wide">{a.code}</strong></span>}
      </div>
    </aside>
  );
}
