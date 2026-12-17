import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { productCopy } from "./product-copy";

const DIR = join(process.cwd(), "content/news");

describe("productos insertados en noticias y guías", () => {
  it("apuntan a productos reales de la tienda, no al catálogo de demostración", () => {
    const bad: string[] = [];
    for (const f of readdirSync(DIR, { recursive: true, encoding: "utf8" }).filter((x) => x.endsWith(".md"))) {
      for (const m of readFileSync(join(DIR, f), "utf8").matchAll(/\{\{\s*product:([\w-]+)\s*\}\}/g)) {
        if (!(m[1]! in productCopy)) bad.push(`${f}: ${m[1]}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
