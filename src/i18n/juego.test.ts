import { describe, expect, it } from "vitest";
import { href, languagesFor, locales, switchPath } from "./config";
import { gameT } from "./juego";

describe("juego en 6 idiomas", () => {
  it("tiene ruta en cada idioma", () => {
    expect(href("es", "game")).toBe("/juego");
    expect(languagesFor("game")).toMatchObject({ es: "/juego", de: "/de/game", "x-default": "/en/game" });
    expect(switchPath("/juego", "fr")).toBe("/fr/game");
    expect(switchPath("/pt/game", "es")).toBe("/juego");
  });
  it("respeta los límites de SEO", () => {
    for (const l of locales) {
      expect(gameT(l).seoTitle.length, l).toBeLessThanOrEqual(62);
      expect(gameT(l).seoDescription.length, l).toBeLessThanOrEqual(160);
    }
  });
  it("solo nombra la carrera en la explicación, nunca en títulos, botones ni al compartir", () => {
    for (const l of locales) {
      const { inspired, faqs, ...rest } = gameT(l);
      expect(JSON.stringify(rest), l).not.toMatch(/dakar/i);
      expect(inspired, l).toMatch(/Dakar 2027|2027 Dakar/);
      expect(faqs[0]!.a, l).toMatch(/Dakar/);
    }
  });
});
