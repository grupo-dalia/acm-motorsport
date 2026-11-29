import { describe, expect, it } from "vitest";
import { addHeadingIds, headingId } from "./headings";

describe("headingId", () => {
  it("quita acentos, signos y mayúsculas", () => {
    expect(headingId("¿Cuánto consume Starlink Mini?")).toBe("cuanto-consume-starlink-mini");
    expect(headingId("Mini <em>vs</em> Estándar")).toBe("mini-vs-estandar");
  });
});

describe("addHeadingIds", () => {
  it("pone id a H2 y H3, evita duplicados y devuelve el índice de H2", () => {
    const { blocks, toc } = addHeadingIds([
      { type: "html", html: "<h2>Paso a paso</h2><p>x</p><h3>1. Elige el sitio</h3>" },
      { type: "video", id: "abc" },
      { type: "html", html: "<h2>Paso a paso</h2>" },
    ]);
    expect((blocks[0] as { html: string }).html).toBe('<h2 id="paso-a-paso">Paso a paso</h2><p>x</p><h3 id="1-elige-el-sitio">1. Elige el sitio</h3>');
    expect((blocks[2] as { html: string }).html).toBe('<h2 id="paso-a-paso-2">Paso a paso</h2>');
    expect(blocks[1]).toEqual({ type: "video", id: "abc" });
    expect(toc).toEqual([
      { id: "paso-a-paso", text: "Paso a paso" },
      { id: "paso-a-paso-2", text: "Paso a paso" },
    ]);
  });
});
