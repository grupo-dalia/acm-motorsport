import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { catalogFingerprint, toProduct } from "./printful-catalog";

const sp = { id: 1, external_id: "x", name: "Camiseta Dune King 4x4", thumbnail_url: null, is_ignored: false };
const v = (id: number, price: string, size: string) => ({
  id, external_id: `v${id}`, name: "", retail_price: price, currency: "EUR", sku: null, size, color: "Black", is_ignored: false,
  availability_status: "active", product: { variant_id: 1, product_id: 1, image: "https://files.cdn.printful.com/a.png", name: "Bella+Canvas 3001 T-shirt" }, files: [],
});

describe("revisión diaria del catálogo", () => {
  it("misma huella si nada cambia, aunque cambie el orden", () => {
    const a = toProduct(sp, [v(1, "29.95", "M")], 0)!;
    const b = toProduct({ ...sp, id: 2, name: "Camiseta Send It 4x4" }, [v(2, "29.95", "L")], 1)!;
    expect(catalogFingerprint([a, b])).toBe(catalogFingerprint([b, a]));
  });
  it("cambia la huella con un precio, una talla o una prenda nueva", () => {
    const base = [toProduct(sp, [v(1, "29.95", "M")], 0)!];
    expect(catalogFingerprint([toProduct(sp, [v(1, "34.95", "M")], 0)!])).not.toBe(catalogFingerprint(base));
    expect(catalogFingerprint([toProduct(sp, [v(1, "29.95", "M"), v(3, "29.95", "XL")], 0)!])).not.toBe(catalogFingerprint(base));
    expect(catalogFingerprint([...base, toProduct({ ...sp, id: 9, name: "Sudadera nueva" }, [v(9, "44.95", "M")], 1)!])).not.toBe(catalogFingerprint(base));
  });
});
