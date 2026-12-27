"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/use-locale";
import { newsletterT, type NewsletterCode } from "@/i18n/newsletter";

type State = { status: "idle" | "loading" | "ok" | "error"; message?: string };

export function NewsletterForm({ className, cta }: { className?: string; cta?: string }) {
  const locale = useLocale();
  const t = newsletterT(locale);
  const [state, setState] = useState<State>({ status: "idle" });
  const id = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), consent: form.get("consent") === "on", website: form.get("website") }),
      });
      const data = (await res.json()) as { ok: boolean; message: string; code?: NewsletterCode };
      // En español, el texto del servidor tal cual; en los demás idiomas, el del código.
      const message = locale === "es" ? data.message : t.msg[data.code ?? (data.ok ? "in" : "error")];
      setState({ status: data.ok ? "ok" : "error", message });
    } catch {
      setState({ status: "error", message: t.msg.error });
    }
  }

  if (state.status === "ok") return <p role="status" className={className}>{state.message}</p>;

  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)}>
      <div className="flex gap-2 border-b border-current/30 focus-within:border-current">
        <label htmlFor={`${id}-email`} className="sr-only">{t.email}</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder={t.placeholder} className="h-14 min-w-0 flex-1 bg-transparent text-lg placeholder:text-current/40 focus:outline-none" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button type="submit" disabled={state.status === "loading"} className="shrink-0 font-medium disabled:opacity-50">
          {state.status === "loading" ? t.sending : cta ?? t.cta}
        </button>
      </div>
      <label className="mt-4 flex items-start gap-2.5 t-small opacity-70">
        <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-racing" />
        <span>{t.consentBefore}<Link href="/legal/privacidad" className="link-u">{t.privacy}</Link>{t.consentAfter}</span>
      </label>
      {state.status === "error" && <p role="alert" className="mt-2 t-small text-racing">{state.message}</p>}
    </form>
  );
}
