"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/domain/sponsorship";
import { t } from "@/content/patrocinio";

const field = "mt-1.5 h-12 w-full rounded-[6px] border border-paper/25 bg-paper/5 px-3 text-base text-paper placeholder:text-paper/40 focus:border-paper focus:outline-none";
const label = "block text-sm font-medium";

/** Solicitud comercial: paquetes con logo, técnico, carrera o a medida. Se lee ?interes= del enlace. */
export function RequestForm({ lang, options }: { lang: Lang; options: { id: string; label: string }[] }) {
  const tx = t[lang];
  const [interest, setInterest] = useState(options[0]?.id ?? "custom");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");

  useEffect(() => {
    const read = () => {
      const i = new URLSearchParams(window.location.search).get("interes");
      if (i && options.some((o) => o.id === i)) setInterest(i);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [options]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => (String(f.get(k) ?? "").trim() || null);
    const kinds = ["technical", "race", "event", "custom"];
    const budget = Number(String(f.get("budget") ?? "").replace(/\D/g, ""));
    setState("busy");
    const res = await fetch("/api/patrocinio/solicitud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        packageId: kinds.includes(interest) ? null : interest,
        kind: kinds.includes(interest) ? interest : "package",
        name: s("name") ?? "",
        company: s("company"),
        email: s("email") ?? "",
        phone: s("phone"),
        country: s("country"),
        budgetCents: budget ? budget * 100 : null,
        message: s("message") ?? "",
        consent: f.get("consent") === "on",
        lang,
      }),
    }).catch(() => null);
    const ok = res?.ok && (await res.json().catch(() => ({}))).ok;
    setState(ok ? "sent" : "error");
  }

  if (state === "sent") return <p role="status" className="t-title">{tx.request.sent}</p>;

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className={`${label} sm:col-span-2`}>
        {tx.request.interest}
        <select value={interest} onChange={(e) => setInterest(e.target.value)} className={`${field} [&>option]:text-ink`}>
          {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </label>
      <label className={label}>{tx.form.name}<input name="name" required autoComplete="name" className={field} /></label>
      <label className={label}>{tx.form.companyName}<input name="company" autoComplete="organization" className={field} /></label>
      <label className={label}>{tx.form.email}<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className={label}>{tx.request.phone}<input name="phone" autoComplete="tel" className={field} /></label>
      <label className={label}>{tx.form.country}<input name="country" maxLength={2} defaultValue="ES" className={`${field} uppercase`} /></label>
      <label className={label}>{tx.request.budget}<input name="budget" inputMode="numeric" className={field} /></label>
      <label className={`${label} sm:col-span-2`}>{tx.request.message}<textarea name="message" required minLength={10} rows={5} className={`${field} h-auto py-3`} /></label>
      <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" name="consent" required className="mt-1" />{tx.request.consent}</label>
      {state === "error" && <p role="alert" className="text-sm text-[#ff8a8f] sm:col-span-2">{tx.request.error}</p>}
      <button type="submit" disabled={state === "busy"} className="h-14 rounded-[var(--radius-btn)] bg-paper text-lg font-semibold text-ink hover:bg-paper/90 disabled:opacity-60 sm:col-span-2 sm:w-fit sm:px-10">{tx.request.submit}</button>
    </form>
  );
}
