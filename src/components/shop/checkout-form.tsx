"use client";
import { siteT } from "@/i18n/site";

import { useLocale } from "@/i18n/use-locale";
import { defaultCountry, href } from "@/i18n/config";
import { shopT, tError } from "@/i18n/shop";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { customerBaseSchema, refineCustomer } from "@/domain/checkout";
import { useCart } from "./cart-provider";
import { OrderSummary } from "./order-summary";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { readMarketingConsent, trackPixel } from "@/lib/meta-pixel";
import { activeCountries, countryLabel, zoneFor } from "@/domain/shipping";
import { DUTIES_NOTICE, LOCAL_FULFILLMENT_COUNTRIES } from "@/content/shipping";

const formSchema = customerBaseSchema.extend({ acceptTerms: z.boolean().refine((v) => v, "Debes aceptar las condiciones") }).superRefine(refineCustomer);
type FormValues = z.input<typeof formSchema>;

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="t-small font-medium">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error && <span role="alert" className="mt-1.5 block text-xs text-racing">{error}</span>}
    </label>
  );
}
const inputCls = "h-12 w-full rounded-[var(--radius-btn)] bg-mist px-4 text-ink placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-ink/25 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-racing/60";

const countries = activeCountries();

export function CheckoutForm({ live = false }: { live?: boolean }) {
  const { cart, totals, hydrated, catalog } = useCart();
  const locale = useLocale();
  const t = shopT(locale);
  const te = (m?: string) => tError(locale, m);
  const regionName = (code: string) => {
    if (locale === "es") return countryLabel(code);
    try { return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code; } catch { return code; }
  };
  const sortedCountries = locale === "es" ? countries : [...countries].sort((a, b) => regionName(a.code).localeCompare(regionName(b.code), locale));
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  // Una clave por intento de compra: reintentos/dobles clics no duplican pedidos.
  const [idemKey] = useState(() => crypto.randomUUID());

  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { country: defaultCountry[locale], acceptTerms: false },
  });

  const [country, postalCode] = useWatch({ control, name: ["country", "postalCode"] });
  const zone = zoneFor(country ?? "ES", postalCode ?? "");

  if (!hydrated) return <div className="h-96 animate-pulse rounded-[6px] bg-mist" aria-busy="true" />;
  if (totals.lines.length === 0)
    return (
      <div className="py-16">
        <p className="t-title">{t.emptyCart}</p>
        <Link href={href(locale, "shop")} className={buttonVariants({ variant: "dark", className: "mt-8" })}>{t.goToShop}</Link>
      </div>
    );

  async function onSubmit(values: FormValues) {
    setServerError(null);
    const { acceptTerms, ...customer } = values;
    const skuOf = (variantId: string) => catalog.flatMap((p) => p.variants).find((v) => v.id === variantId)?.sku || variantId;
    trackPixel("InitiateCheckout", {
      contentIds: totals.lines.map((l) => skuOf(l.variantId)),
      valueCents: totals.totalCents,
      numItems: totals.lines.reduce((s, l) => s + l.qty, 0),
      contents: totals.lines.map((l) => ({ id: skuOf(l.variantId), quantity: l.qty, itemPriceCents: l.unitCents })),
    });
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // marketingConsent: el servidor solo manda la compra a Meta (API de conversiones) si es true.
      body: JSON.stringify({ cart, customer, acceptTerms, idempotencyKey: idemKey, marketingConsent: readMarketingConsent(), locale }),
    });
    const data = (await res.json().catch(() => ({ ok: false, message: t.networkError }))) as { ok: boolean; message?: string; redirectUrl?: string };
    if (!data.ok || !data.redirectUrl) {
      setServerError(te(data.message) ?? t.genericError);
      return;
    }
    if (/^https?:\/\//.test(data.redirectUrl)) window.location.assign(data.redirectUrl); // Stripe Checkout
    else router.push(data.redirectUrl);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <fieldset className="space-y-5">
          <legend className="t-sub mb-2">{t.contact}</legend>
          <Field label={t.email} error={te(errors.email?.message)}>
            <input type="email" autoComplete="email" className={inputCls} aria-invalid={!!errors.email} {...register("email")} />
          </Field>
          <Field label={t.phone} error={te(errors.phone?.message)}>
            <input type="tel" autoComplete="tel" className={inputCls} {...register("phone")} />
          </Field>
        </fieldset>
        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="t-sub mb-2">{t.address}</legend>
          <Field label={t.fullName} error={te(errors.name?.message)} className="sm:col-span-2">
            <input autoComplete="name" className={inputCls} aria-invalid={!!errors.name} {...register("name")} />
          </Field>
          <Field label={t.street} error={te(errors.address1?.message)} className="sm:col-span-2">
            <input autoComplete="address-line1" className={inputCls} aria-invalid={!!errors.address1} {...register("address1")} />
          </Field>
          <Field label={t.street2} className="sm:col-span-2">
            <input autoComplete="address-line2" className={inputCls} {...register("address2")} />
          </Field>
          <Field label={t.postalCode} error={te(errors.postalCode?.message)}>
            <input autoComplete="postal-code" className={inputCls} aria-invalid={!!errors.postalCode} {...register("postalCode")} />
          </Field>
          <Field label={t.city} error={te(errors.city?.message)}>
            <input autoComplete="address-level2" className={inputCls} aria-invalid={!!errors.city} {...register("city")} />
          </Field>
          <Field label={t.province} error={te(errors.province?.message)}>
            <input autoComplete="address-level1" className={inputCls} aria-invalid={!!errors.province} {...register("province")} />
          </Field>
          <Field label={t.country} error={te(errors.country?.message)}>
            <select className={inputCls} {...register("country")}>
              {sortedCountries.map((c) => <option key={c.code} value={c.code}>{regionName(c.code)}</option>)}
            </select>
          </Field>
        </fieldset>
        <label className="flex items-start gap-3 text-slate">
          <input type="checkbox" className="mt-0.5 size-4 accent-racing" {...register("acceptTerms")} />
          <span>{t.acceptPre} <Link href="/legal/condiciones" className="underline underline-offset-2">{t.acceptTerms}</Link> {t.acceptAnd} <Link href="/legal/privacidad" className="underline underline-offset-2">{t.acceptPrivacy}</Link>.</span>
        </label>
        {errors.acceptTerms && <p role="alert" className="-mt-6 text-xs text-racing">{te(errors.acceptTerms.message)}</p>}
      </div>

      <div className="lg:col-span-5">
        <div className="space-y-4 lg:sticky lg:top-28">
          <OrderSummary editableCoupon={false} />
          {!live && <p className="t-small text-slate">{t.testCheckout}</p>}
          {zone?.active && zone.dutiesNotice && !LOCAL_FULFILLMENT_COUNTRIES.includes(country ?? "") && <p className="t-small text-slate">{locale === "es" ? DUTIES_NOTICE : siteT(locale).duties}</p>}
          {serverError && <p role="alert" className="text-racing">{serverError}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (live ? t.openingPayment : t.creatingOrder) : live ? t.goToPayment : t.confirmTest}
          </Button>
          {live && <p className="t-small text-slate">{t.stripeNote}</p>}
        </div>
      </div>
    </form>
  );
}
