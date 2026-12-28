import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { href, locales } from "./config";
import { collectionNames } from "./collections";

const newsDir = join(process.cwd(), "content/news");
const file = (lang: string, translationOf: string) => {
  if (lang === "es") return join(newsDir, `${translationOf}.md`);
  const dir = join(newsDir, lang);
  const f = readdirSync(dir).find((n) => readFileSync(join(dir, n), "utf8").includes(`translationOf: ${translationOf}\n`));
  if (!f) throw new Error(`sin traducción ${lang} de ${translationOf}`);
  return join(dir, f);
};

describe("enlaces a las colecciones", () => {
  it("tienen nombre en los 6 idiomas", () => {
    for (const l of locales) {
      const c = collectionNames[l];
      expect(c.tees && c.hoodies && c.by).toBeTruthy();
    }
  });
  it("la guía del Pajero MK1 enlaza a camisetas 4x4 en cada idioma", () => {
    for (const l of locales) expect(readFileSync(file(l, "mitsubishi-pajero-mk1-guia"), "utf8")).toContain(`](${href(l, "tees4x4")})`);
  });
  it("la guía de regularidad enlaza a camisetas 4x4 y sudaderas en cada idioma", () => {
    for (const l of locales) {
      const s = readFileSync(file(l, "que-es-un-rally-de-regularidad"), "utf8");
      expect(s).toContain(`](${href(l, "tees4x4")})`);
      expect(s).toContain(`](${href(l, "hoodies")})`);
    }
  });
});
