import { z } from "zod";
import type { Product } from "./catalog";
import type { ShippingZone } from "@/content/shipping";
import { flatShippingCents, homeZone } from "./shipping";
import { activeCampaign, activeShippingPromo } from "@/content/pricing";

/**
 * Carrito: estado mínimo en cliente (solo IDs y cantidades).
 * Los precios se recalculan SIEMPRE en servidor a partir del catálogo.
 */
export const MAX_QTY = 10;

export const cartLineSchema = z.object({
  productId: z.string().min(1).max(80),
  variantId: z.string().min(1).max(120),
  qty: z.number().int().min(1).max(MAX_QTY),
});
export const cartSchema = z.object({ lines: z.array(cartLineSchema).max(50), coupon: z.string().max(40).nullable().default(null) });

export type CartLine = z.infer<typeof cartLineSchema>;
export type Cart = z.infer<typeof cartSchema>;

export const emptyCart: Cart = { lines: [], coupon: null };

export type CartAction =
  | { type: "add"; line: CartLine }
  | { type: "setQty"; variantId: string; qty: number }
  | { type: "remove"; variantId: string }
  | { type: "coupon"; code: string | null }
  | { type: "clear" }
  | { type: "hydrate"; cart: Cart };

export function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case "add": {
      const existing = state.lines.find((l) => l.variantId === action.line.variantId);
      if (existing) {
        return {
          ...state,
          lines: state.lines.map((l) => (l.variantId === action.line.variantId ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.line.qty) } : l)),
        };
      }
      return { ...state, lines: [...state.lines, { ...action.line, qty: Math.min(MAX_QTY, action.line.qty) }] };
    }
    case "setQty":
      if (action.qty <= 0) return { ...state, lines: state.lines.filter((l) => l.variantId !== action.variantId) };
      return { ...state, lines: state.lines.map((l) => (l.variantId === action.variantId ? { ...l, qty: Math.min(MAX_QTY, action.qty) } : l)) };
    case "remove":
      return { ...state, lines: state.lines.filter((l) => l.variantId !== action.variantId) };
    case "coupon":
      return { ...state, coupon: action.code };
    case "clear":
      return emptyCart;
    case "hydrate":
      return action.cart;
  }
}

/** Envío a España peninsular y Baleares (zona "ES" de src/content/shipping.ts). */
export const SHIPPING_RULES = { flatCents: homeZone().rate.flatCents, freeFromCents: homeZone().rate.freeFromCents ?? Number.POSITIVE_INFINITY } as const;

/** Reglas de envío en una fecha: con una promo de envío gratis activa, gratis desde 0 €. */
export function shippingRules(now = new Date()): { flatCents: number; freeFromCents: number; promo: string | null } {
  const promo = activeShippingPromo(now);
  return promo ? { flatCents: SHIPPING_RULES.flatCents, freeFromCents: 0, promo: promo.label } : { ...SHIPPING_RULES, promo: null };
}

/** Códigos de descuento. CLUB10 es el regalo de bienvenida del Club ACM (newsletter). */
export const CLUB_COUPON = "CLUB10";
/** Código del correo de Navidad a clientes. */
export const XMAS_COUPON = "REYES10";
/** Código que Andrés dice en los vídeos de YouTube (decidido el 27/12/2026): −10 %, sin caducidad, en todos los idiomas. Este sí es público. */
export const VIDEO_COUPON = "ACMTV10";
export type CouponDef = {
  percent: number;
  label: string;
  until?: string;
  /** No se suma a una campaña activa: se queda la mejor de las dos rebajas, nunca las dos. */
  noStack?: boolean;
};
export const DEMO_COUPONS: Record<string, CouponDef> = {
  [CLUB_COUPON]: { percent: 0.1, label: "Club ACM −10 %" },
  [XMAS_COUPON]: { percent: 0.1, label: "Navidad −10 %", until: "2027-01-06T23:59:59+01:00" },
  // La etiqueta sale en el carrito de todos los idiomas y como nombre del cupón en Stripe: así se cuentan las ventas de YouTube.
  [VIDEO_COUPON]: { percent: 0.1, label: "ACMTV10 −10 %", noStack: true },
};

/**
 * Parte del código que se aplica sobre precios ya rebajados por la campaña.
 * Sin campaña, o si el código se suma, el porcentaje tal cual. Si no se suma: lo que le falte a la campaña para llegar
 * al código (campaña −10 % y código −10 % → 0; campaña −5 % y código −10 % → ~5,3 % sobre el precio rebajado).
 */
export function couponPercent(c: CouponDef, now = new Date()): number {
  const camp = c.noStack ? activeCampaign(now) : null;
  if (!camp) return c.percent;
  const cp = camp.percent / 100;
  return Math.max(0, (c.percent - cp) / (1 - cp));
}

/** Código válido en una fecha (los de campaña caducan). */
export function couponFor(code: string | null | undefined, now = new Date()) {
  if (!code) return undefined;
  const c = DEMO_COUPONS[code.trim().toUpperCase()];
  return c && (!c.until || now <= new Date(c.until)) ? c : undefined;
}

export type PricedLine = CartLine & {
  name: string;
  slug: string;
  variantLabel: string;
  unitCents: number;
  totalCents: number;
  fulfillment: Product["fulfillment"];
};

export type CartTotals = {
  lines: PricedLine[];
  invalid: CartLine[];
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  coupon: { code: string; label: string } | null;
  /** El código es válido pero no rebaja más porque ya hay una campaña igual o mejor. */
  couponCoveredByCampaign: boolean;
};

/** Precio autoritativo del carrito a partir del catálogo. Las líneas no válidas se separan. */
export function priceCart(cart: Cart, catalog: Product[], zone: ShippingZone = homeZone(), now = new Date()): CartTotals {
  const lines: PricedLine[] = [];
  const invalid: CartLine[] = [];
  for (const line of cart.lines) {
    const product = catalog.find((p) => p.id === line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (!product || !variant || !variant.available || product.fulfillment === "affiliate") {
      invalid.push(line);
      continue;
    }
    const color = product.colors.find((c) => c.id === variant.colorId);
    lines.push({
      ...line,
      name: product.name,
      slug: product.slug,
      variantLabel: [color?.name, variant.size].filter(Boolean).join(" · "),
      unitCents: variant.priceCents,
      totalCents: variant.priceCents * line.qty,
      fulfillment: product.fulfillment,
    });
  }
  const subtotalCents = lines.reduce((s, l) => s + l.totalCents, 0);
  const couponDef = couponFor(cart.coupon, now);
  const pct = couponDef ? couponPercent(couponDef, now) : 0;
  const discountCents = Math.round(subtotalCents * pct);
  const afterDiscount = subtotalCents - discountCents;
  // Zonas con tarifa de Printful: aquí 0; el importe real se pide a Printful al crear el pedido.
  const shippingCents = flatShippingCents(zone, afterDiscount, lines.length > 0, now) ?? 0;
  return {
    lines,
    invalid,
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents: afterDiscount + shippingCents,
    coupon: couponDef && cart.coupon ? { code: cart.coupon.toUpperCase(), label: couponDef.label } : null,
    couponCoveredByCampaign: !!couponDef && pct === 0,
  };
}

export function cartCount(cart: Cart) {
  return cart.lines.reduce((s, l) => s + l.qty, 0);
}
