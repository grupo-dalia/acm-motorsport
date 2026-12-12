"use client";

import { useLocale } from "@/i18n/use-locale";
import { shopT } from "@/i18n/shop";

import { useState } from "react";
import { useCart } from "./cart-provider";
import { formatPrice } from "@/lib/format";
import { shippingRules } from "@/domain/cart";

export function OrderSummary({ editableCoupon = true }: { editableCoupon?: boolean }) {
  const { totals, cart, dispatch } = useCart();
  const locale = useLocale();
  const t = shopT(locale);
  const [code, setCode] = useState(cart.coupon ?? "");

  function apply(e: React.FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    dispatch({ type: "coupon", code: c || null });
  }

  const invalidCoupon = cart.coupon && !totals.coupon;

  return (
    <div className="rounded-[6px] bg-mist p-6">
      <p className="t-sub">{t.summary}</p>
      <dl className="mt-6 space-y-3">
        <div className="flex justify-between"><dt className="text-slate">{t.subtotal}</dt><dd className="tnum">{formatPrice(totals.subtotalCents, locale)}</dd></div>
        {totals.discountCents > 0 && <div className="flex justify-between"><dt className="text-slate">{totals.coupon?.label}</dt><dd className="tnum">−{formatPrice(totals.discountCents, locale)}</dd></div>}
        <div className="flex justify-between"><dt className="text-slate">{t.shippingCost}</dt><dd className="tnum">{locale !== "es" ? "At checkout" : totals.shippingCents === 0 ? t.free : formatPrice(totals.shippingCents, locale)}</dd></div>
        <div className="flex justify-between border-t border-line-dark pt-4 t-sub"><dt>{locale !== "es" ? "Total before shipping" : t.total}</dt><dd className="tnum">{formatPrice(locale !== "es" ? totals.totalCents - totals.shippingCents : totals.totalCents, locale)}</dd></div>
      </dl>
      <p className="mt-2 t-small text-slate">{locale !== "es" ? "Prices include Spanish VAT. Orders shipped outside the EU are charged without it, and shipping is calculated for your country on the payment page." : `IVA incluido. ${shippingRules().promo ? "Envío gratis hasta Reyes." : `Envío gratis desde ${formatPrice(shippingRules().freeFromCents, locale)}.`}`}</p>
      {editableCoupon && (
        <form onSubmit={apply} className="mt-6 flex gap-2">
          <label htmlFor="coupon" className="sr-only">{t.discountCode}</label>
          <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} placeholder={t.discountCode} className="h-11 min-w-0 flex-1 rounded-[var(--radius-btn)] bg-paper px-3 uppercase placeholder:normal-case placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-ink/20" />
          <button type="submit" className="h-11 rounded-[var(--radius-btn)] bg-ink px-4 font-medium text-paper">{t.apply}</button>
        </form>
      )}
      {invalidCoupon && <p role="alert" className="mt-2 t-small text-racing">{t.invalidCode(cart.coupon ?? "")}</p>}
    </div>
  );
}
