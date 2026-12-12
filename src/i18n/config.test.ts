import { describe, expect, it } from "vitest";
import { href, languagesFor, localeFromPath, switchPath } from "./config";
import { localizedName } from "./product";

describe("i18n config", () => {
  it("saca el idioma de la ruta", () => {
    expect(localeFromPath("/tienda")).toBe("es");
    expect(localeFromPath("/en/shop/x")).toBe("en");
    expect(localeFromPath("/entrevista")).toBe("es");
  });
  it("construye rutas por idioma", () => {
    expect(href("es", "shop", "/camiseta-x")).toBe("/tienda/camiseta-x");
    expect(href("en", "shop", "/camiseta-x")).toBe("/en/shop/camiseta-x");
    expect(href("en", "success")).toBe("/en/checkout/success");
    expect(href("es", "home")).toBe("/");
    expect(href("en", "home")).toBe("/en");
    expect(languagesFor("shop")).toMatchObject({ es: "/tienda", en: "/en/shop", "x-default": "/en/shop" });
  });
  it("cambia de idioma manteniendo la página", () => {
    expect(switchPath("/tienda/camiseta-x", "en")).toBe("/en/shop/camiseta-x");
    expect(switchPath("/en/shop/camiseta-x", "es")).toBe("/tienda/camiseta-x");
    expect(switchPath("/checkout/exito", "en")).toBe("/en/checkout/success");
    expect(switchPath("/en/cart", "es")).toBe("/carrito");
    expect(switchPath("/motorsport", "en")).toBe("/en");
    expect(switchPath("/en", "es")).toBe("/");
  });
  it("traduce nombres de producto", () => {
    expect(localizedName("en", "camiseta-send-it-4x4", "Camiseta Send It 4x4")).toBe("Send It 4x4 T-shirt");
    expect(localizedName("en", "desconocida", "Camiseta Sin Plomo 98")).toBe("Sin Plomo 98 T-shirt");
    expect(localizedName("es", "camiseta-send-it-4x4", "Camiseta Send It 4x4")).toBe("Camiseta Send It 4x4");
  });
});
