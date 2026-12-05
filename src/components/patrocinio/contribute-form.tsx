"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Lock } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Lang } from "@/domain/sponsorship";
import { t, spPaths } from "@/content/patrocinio";

export type DirectPackage = { id: string; name: string; perk: string; priceCents: number };

const field = "mt-1.5 h-12 w-full rounded-[6px] border border-line-dark bg-paper px-3 text-base text-ink focus:border-racing focus:outline-none";
const label = "block text-sm font-medium text-ink";

/** UTM y origen de la visita, para saber qué vídeo o campaña trae colaboradores. */
function readSource(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const q = new URLSearchParams(window.location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"]) {
      const v = q.get(k);
      if (v) out[k] = v.slice(0, 200);
    }
    if (document.referrer) out.referrer = document.referrer.slice(0, 200);
  } catch {
    /* nada */
  }
  return out;
}

/**
 * Tarjetas de los paquetes con pago directo + formulario. El importe lo decide el servidor:
 * aquí solo se manda qué paquete o cuánto quiere aportar la persona.
 */
export function ContributeForm({ lang, packages, open }: { lang: Lang; packages: DirectPackage[]; open: boolean }) {
  const tx = t[lang].form;
  const [selected, setSelected] = useState<string>(packages[1]?.id ?? packages[0]?.id ?? "custom");
  const [custom, setCustom] = useState("20");
  const [party, setParty] = useState<"person" | "company">("person");
  const [display, setDisplay] = useState<"name" | "company" | "anonymous">("name");
  const [invoice, setInvoice] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("paquete");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preselección desde el enlace
    if (p && (p === "custom" || packages.some((x) => x.id === p))) setSelected(p);
  }, [packages]);

  const amount = useMemo(() => {
    if (selected !== "custom") return packages.find((p) => p.id === selected)?.priceCents ?? null;
    const n = Math.round(Number(custom.replace(",", ".")) * 100);
    return Number.isFinite(n) ? n : null;
  }, [selected, custom, packages]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const str = (k: string) => (String(f.get(k) ?? "").trim() || null);
    const body = {
      packageId: selected === "custom" ? null : selected,
      customCents: selected === "custom" ? amount : null,
      party,
      name: str("name") ?? "",
      email: str("email") ?? "",
      company: party === "company" ? str("company") : null,
      taxId: party === "company" || invoice ? str("taxId") : null,
      country: (str("country") ?? "ES").toUpperCase(),
      wantsInvoice: party === "company" || invoice,
      display,
      publicName: display === "anonymous" ? null : str("publicName"),
      publishConsent: display !== "anonymous" && f.get("publish") === "on",
      acceptTerms: f.get("terms") === "on",
      marketing: f.get("marketing") === "on",
      lang,
      source: readSource(),
    };
    setBusy(true);
    try {
      const res = await fetch("/api/patrocinio/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.redirectUrl) {
        window.location.href = json.redirectUrl;
        return;
      }
      setError(json.issues?.[0]?.message ?? tx.error);
    } catch {
      setError(tx.error);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="grid gap-10 text-ink lg:grid-cols-[1.1fr_1fr]" noValidate>
      <fieldset>
        <legend className="t-small uppercase tracking-[0.14em] text-slate">{tx.choose}</legend>
        <div className="mt-4 grid gap-3">
          {packages.map((p) => (
            <label key={p.id} className={`flex cursor-pointer items-start gap-4 rounded-[8px] border p-5 transition-colors ${selected === p.id ? "border-racing bg-racing/5" : "border-line-dark hover:border-ink/40"}`}>
              <input type="radio" name="pkg" value={p.id} checked={selected === p.id} onChange={() => setSelected(p.id)} className="mt-1.5 accent-[var(--color-racing,#e3141e)]" />
              <span className="flex-1">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="t-sub">{p.name}</span>
                  <span className="text-xl font-semibold">{formatPrice(p.priceCents)}</span>
                </span>
                <span className="mt-1 block text-slate">{p.perk}</span>
              </span>
            </label>
          ))}
          <label className={`flex cursor-pointer items-start gap-4 rounded-[8px] border p-5 transition-colors ${selected === "custom" ? "border-racing bg-racing/5" : "border-line-dark hover:border-ink/40"}`}>
            <input type="radio" name="pkg" value="custom" checked={selected === "custom"} onChange={() => setSelected("custom")} className="mt-1.5" />
            <span className="flex-1">
              <span className="t-sub">{t[lang].customTitle}</span>
              <span className="mt-1 block text-slate">{t[lang].customLead}</span>
              {selected === "custom" && (
                <span className="mt-3 flex items-center gap-2">
                  <input inputMode="decimal" aria-label={tx.amount} value={custom} onChange={(e) => setCustom(e.target.value)} className={`${field} mt-0 w-32`} />
                  <span className="text-lg">€</span>
                </span>
              )}
            </span>
          </label>
        </div>
      </fieldset>

      <div className="grid content-start gap-5">
        <fieldset>
          <legend className={label}>{tx.party}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["person", "company"] as const).map((v) => (
              <button type="button" key={v} onClick={() => { setParty(v); if (v === "company") setDisplay("company"); else if (display === "company") setDisplay("name"); }} className={`h-11 rounded-[6px] border text-sm font-medium ${party === v ? "border-ink bg-ink text-paper" : "border-line-dark text-ink"}`} aria-pressed={party === v}>
                {v === "person" ? tx.person : tx.company}
              </button>
            ))}
          </div>
        </fieldset>
        <label className={label}>{tx.name}<input name="name" required autoComplete="name" className={field} /></label>
        <label className={label}>{tx.email}<input name="email" type="email" required autoComplete="email" className={field} /></label>
        {party === "company" && <label className={label}>{tx.companyName}<input name="company" required autoComplete="organization" className={field} /></label>}
        <div className="grid grid-cols-[1fr_7rem] gap-3">
          {(party === "company" || invoice) ? <label className={label}>{tx.taxId}<input name="taxId" required className={field} /></label> : <span />}
          <label className={label}>{tx.country}<input name="country" defaultValue="ES" maxLength={2} autoComplete="country" className={`${field} uppercase`} /></label>
        </div>
        {party === "person" && (
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" style={{ accentColor: "#e3141e" }} className="h-5 w-5 shrink-0"  checked={invoice} onChange={(e) => setInvoice(e.target.checked)} />{tx.invoice}</label>
        )}

        <fieldset>
          <legend className={label}>{tx.display}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {([["name", tx.displayName], ...(party === "company" ? [["company", tx.displayCompany]] : []), ["anonymous", tx.displayAnon]] as [typeof display, string][]).map(([v, l]) => (
              <button type="button" key={v} onClick={() => setDisplay(v)} className={`h-10 rounded-full border px-4 text-sm ${display === v ? "border-ink bg-ink text-paper" : "border-line-dark text-ink"}`} aria-pressed={display === v}>{l}</button>
            ))}
          </div>
        </fieldset>
        {display !== "anonymous" && (
          <>
            <label className={label}>{tx.publicName}<input name="publicName" maxLength={60} className={field} /><span className="mt-1 block text-xs font-normal text-slate">{tx.publicNameHint}</span></label>
            <label className="flex items-start gap-3 text-sm"><input type="checkbox" style={{ accentColor: "#e3141e" }}  name="publish" required className="mt-0.5 h-5 w-5 shrink-0" />{tx.publish}</label>
          </>
        )}
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" style={{ accentColor: "#e3141e" }}  name="terms" required className="mt-0.5 h-5 w-5 shrink-0" /><span>{tx.terms} <Link href={spPaths[lang].terms} target="_blank" className="link-u">{tx.termsLink}</Link>.</span></label>
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" style={{ accentColor: "#e3141e" }}  name="marketing" className="mt-0.5 h-5 w-5 shrink-0" />{tx.marketing}</label>

        {error && <p role="alert" className="rounded-[6px] bg-racing/10 p-3 text-sm text-racing-dark">{error}</p>}
        {!open && <p role="status" className="rounded-[6px] bg-ink p-3 text-sm text-paper">{lang === "en" ? "Payments open very soon. Meanwhile, businesses can send a request below." : "Abrimos los pagos muy pronto. Mientras, si eres empresa, puedes mandarnos tu solicitud más abajo."}</p>}
        <button type="submit" disabled={!open || busy || !amount || amount < 1000} className="h-14 rounded-[var(--radius-btn)] bg-racing text-lg font-semibold text-paper transition-colors hover:bg-racing-dark disabled:opacity-50">
          {busy ? tx.sending : `${tx.submit}${amount && amount >= 1000 ? ` · ${formatPrice(amount)}` : ""}`}
        </button>
        <p className="flex items-center gap-2 text-sm text-slate"><Lock className="size-4" aria-hidden />{tx.secure}</p>
      </div>
    </form>
  );
}
