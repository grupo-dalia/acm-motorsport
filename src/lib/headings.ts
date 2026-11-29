/** Anclas para los titulares de los artículos (sin dependencias de servidor, para poder testearlo). */
export type TocItem = { id: string; text: string };
type HtmlBlock = { type: "html"; html: string };

/** "¿Cuánto consume Starlink Mini?" → "cuanto-consume-starlink-mini" (para anclas #id). */
export function headingId(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;|&#\d+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Da un id a cada H2/H3 (para enlazar a una sección y que Google pueda mostrar "Ir a…")
 * y devuelve el índice de H2 del artículo.
 */
export function addHeadingIds<B extends { type: string }>(blocks: B[]): { blocks: B[]; toc: TocItem[] } {
  const seen = new Map<string, number>();
  const toc: TocItem[] = [];
  const out = blocks.map((b) => {
    if (b.type !== "html") return b;
    const html = (b as unknown as HtmlBlock).html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => {
      const base = headingId(inner) || "seccion";
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      const id = n ? `${base}-${n + 1}` : base;
      if (level === "2") toc.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim() });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    });
    return { ...b, html };
  });
  return { blocks: out, toc };
}
