import { describe, expect, it } from "vitest";
import { cartReducer, emptyCart, priceCart, MAX_QTY, SHIPPING_RULES } from "./cart";
import { demoCatalog } from "@/integrations/commerce/demo-catalog";

const tee = demoCatalog.find((p) => p.id === "tee-acm-core")!;
const teeM = tee.variants.find((v) => v.size === "M")!;
const stickers = demoCatalog.find((p) => p.id === "stickers-pack")!;

describe("cartReducer", () => {
  it("suma cantidades de la misma variante y respeta el máximo", () => {
    let c = cartReducer(emptyCart, { type: "add", line: { productId: tee.id, variantId: teeM.id, qty: 4 } });
    c = cartReducer(c, { type: "add", line: { productId: tee.id, variantId: teeM.id, qty: 9 } });
    expect(c.lines).toHaveLength(1);
    expect(c.lines[0]!.qty).toBe(MAX_QTY);
  });
  it("elimina la línea al poner cantidad 0", () => {
    const c = cartReducer({ ...emptyCart, lines: [{ productId: tee.id, variantId: teeM.id, qty: 1 }] }, { type: "setQty", variantId: teeM.id, qty: 0 });
    expect(c.lines).toHaveLength(0);
  });
});

describe("priceCart (precio autoritativo)", () => {
  it("usa el precio del catálogo, no el del cliente", () => {
    const t = priceCart({ coupon: null, lines: [{ productId: tee.id, variantId: teeM.id, qty: 2 }] }, demoCatalog);
    expect(t.subtotalCents).toBe(tee.priceCents * 2);
  });
  it("aplica envío por debajo del umbral y gratis por encima", () => {
    const feb = new Date("2027-02-01T12:00:00+01:00");
    const small = priceCart({ coupon: null, lines: [{ productId: stickers.id, variantId: stickers.variants[0]!.id, qty: 1 }] }, demoCatalog, undefined, feb);
    expect(small.shippingCents).toBe(SHIPPING_RULES.flatCents);
    const big = priceCart({ coupon: null, lines: [{ productId: tee.id, variantId: teeM.id, qty: 3 }] }, demoCatalog, undefined, feb);
    expect(big.shippingCents).toBe(0);
  });
  it("envío gratis sin mínimo durante la promo de Navidad y código REYES10 hasta Reyes", () => {
    const dec = new Date("2026-12-10T12:00:00+01:00");
    const cart = { coupon: "reyes10", lines: [{ productId: stickers.id, variantId: stickers.variants[0]!.id, qty: 1 }] };
    const t = priceCart(cart, demoCatalog, undefined, dec);
    expect(t.shippingCents).toBe(0);
    expect(t.coupon?.code).toBe("REYES10");
    expect(t.discountCents).toBeGreaterThan(0);
    expect(priceCart(cart, demoCatalog, undefined, new Date("2027-01-10T12:00:00+01:00")).coupon).toBeNull();
  });
  it("separa variantes inexistentes, agotadas o de afiliación", () => {
    const aff = demoCatalog.find((p) => p.fulfillment === "affiliate")!;
    const t = priceCart(
      {
        coupon: null,
        lines: [
          { productId: tee.id, variantId: "no-existe", qty: 1 },
          { productId: tee.id, variantId: "tee-acm-core-blanco-xxl", qty: 1 },
          { productId: aff.id, variantId: aff.variants[0]!.id, qty: 1 },
        ],
      },
      demoCatalog,
    );
    expect(t.lines).toHaveLength(0);
    expect(t.invalid).toHaveLength(3);
  });
  it("aplica el cupón del Club e ignora cupones desconocidos o de prueba", () => {
    const lines = [{ productId: tee.id, variantId: teeM.id, qty: 1 }];
    expect(priceCart({ coupon: "club10", lines }, demoCatalog).discountCents).toBe(Math.round(tee.priceCents * 0.1));
    expect(priceCart({ coupon: "DEMO10", lines }, demoCatalog).discountCents).toBe(0); // el cupón de pruebas ya no existe en producción
    expect(priceCart({ coupon: "GRATIS", lines }, demoCatalog).discountCents).toBe(0);
  });
});
