import { affiliateById } from "@/content/affiliates";

/** Bloque de afiliado dentro de un artículo. Siempre con divulgación visible. */
const en: Record<string, { pitch: string; cta: string }> = {
  starlink: { pitch: "The dish on our Pajero's roof. Sign up through our referral link and Starlink gives you a referral reward (amount and terms depend on your country).", cta: "Get Starlink with our referral" },
};

export function AffiliateBox({ id, locale = "es" }: { id: string; locale?: "es" | "en" }) {
  const base = affiliateById(id);
  if (!base) return null;
  const isEn = locale === "en";
  const a = isEn && en[id] ? { ...base, ...en[id] } : base;
  return (
    <aside className="my-10 rounded-[8px] bg-mist p-6 text-ink sm:p-8" aria-label={`${isEn ? "Recommendation" : "Recomendación"}: ${a.name}`}>
      <p className="t-small text-slate">{isEn ? "Affiliate or referral link · it helps us reach the Dakar at no extra cost to you" : "Enlace de afiliado o referido · nos ayuda a llegar al Dakar sin coste extra para ti"}</p>
      <p className="t-title mt-3">{a.name}</p>
      <p className="mt-2 max-w-[56ch] text-base text-slate">{a.pitch}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5 text-base">
        {a.url ? (
          <a href={`/go/${a.id}`} rel="sponsored nofollow" className="inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-racing px-6 font-medium text-paper no-underline hover:bg-racing-dark">{a.cta}</a>
        ) : (
          <span className="t-small text-slate">Enlace pendiente de configurar</span>
        )}
        {a.code && <span>{isEn ? "Code" : "Código"} <strong className="tracking-wide">{a.code}</strong></span>}
      </div>
    </aside>
  );
}
