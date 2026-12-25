import { describe, expect, it } from "vitest";
import { foreignLocales, href, languagesFor, locales, switchPath } from "./config";
import { starlinkT } from "./starlink";

describe("página de Starlink en 6 idiomas", () => {
  it("tiene ruta en cada idioma y cambia de idioma sin perderse", () => {
    expect(href("es", "starlink")).toBe("/starlink");
    expect(href("pt", "starlink")).toBe("/pt/starlink");
    expect(languagesFor("starlink")).toMatchObject({ es: "/starlink", de: "/de/starlink", "x-default": "/en/starlink" });
    expect(switchPath("/starlink", "fr")).toBe("/fr/starlink");
    expect(switchPath("/it/starlink", "es")).toBe("/starlink");
  });
  it("respeta los límites de SEO", () => {
    for (const l of locales) {
      const t = starlinkT(l);
      expect(t.seoTitle.length, l).toBeLessThanOrEqual(62);
      expect(t.seoDescription.length, l).toBeLessThanOrEqual(160);
    }
  });
  it("no promete cifras de recompensa ni precios fuera de España", () => {
    for (const l of foreignLocales) {
      const text = JSON.stringify(starlinkT(l));
      expect(text, l).not.toMatch(/[€$£]|\b\d+\s?(euros?|eur|usd|dollars?)\b/i);
    }
  });
});
