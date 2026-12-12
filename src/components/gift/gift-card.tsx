"use client";

import { useState } from "react";
import localFont from "next/font/local";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { giftCardT } from "@/i18n/gift-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import s from "./gift-card.module.css";

const barlow = localFont({
  src: [
    { path: "../../fonts/barlow-condensed-latin-800-italic.woff2", weight: "800", style: "italic" },
    { path: "../../fonts/barlow-condensed-latin-900-italic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-barlow-c",
  display: "swap",
});

/** Formulario + vista previa de la tarjeta regalo. Al imprimir solo sale la tarjeta (ver .gift-print en globals.css). */
export function GiftCardMaker({ locale }: { locale: Locale }) {
  const t = giftCardT(locale);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [gift, setGift] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-start">
      <div className="gift-noprint">
        <div className={s.form}>
          <label>{t.to}<input value={to} onChange={(e) => setTo(e.target.value)} maxLength={40} placeholder={t.toPlaceholder} /></label>
          <label>{t.from}<input value={from} onChange={(e) => setFrom(e.target.value)} maxLength={40} placeholder={t.fromPlaceholder} /></label>
          <label>{t.gift}<input value={gift} onChange={(e) => setGift(e.target.value)} maxLength={60} placeholder={t.giftPlaceholder} /></label>
          <label>{t.message}<textarea value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={140} placeholder={t.messagePlaceholder} /></label>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Button type="button" onClick={() => window.print()}>{t.print}</Button>
          <Link href={href(locale, "shop")} className="link-u">{t.chooseGift}</Link>
        </div>
        <p className="t-small mt-4 text-slate">{t.printHint}</p>
      </div>

      <div className="gift-print">
        <div className={cn(s.card, barlow.variable)} aria-label={t.title}>
          <div className={s.top}>
            <p className={s.logo}>AC<b>M</b><span>MOTORSPORT</span></p>
            <p className={s.kicker}>{t.kicker}</p>
          </div>
          <p className={s.headline}>{t.line1}<span>{t.line2}</span></p>
          <div className={s.bars} aria-hidden><i /><i /><i /></div>
          <p className={s.body}>{t.onTheWay(gift.trim() || t.defaultGift)}</p>
          {msg.trim() && <p className={s.msg}>“{msg.trim()}”</p>}
          <div className={s.people}>
            <p><em>{t.toLabel}:</em>{to.trim() || "…"}</p>
            <p><em>{t.fromLabel}:</em>{from.trim() || "…"}</p>
          </div>
          <p className={s.foot}>acm<b>motorsport</b>.com</p>
        </div>
      </div>
    </div>
  );
}
