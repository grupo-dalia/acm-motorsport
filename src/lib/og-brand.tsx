import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ASPA, ASPA_VIEWBOX, brand } from "@/lib/brand";

/** Piezas comunes de las imágenes para compartir (Open Graph) con la identidad 2027. */

const ttf = (file: string) => readFile(join(process.cwd(), "src/fonts/brand", file));

/** Work Sans 700 («WorkB»), Work Sans 400 («Work») y DM Mono 400 («Mono») para ImageResponse. */
export async function ogFonts() {
  const [bold, regular, mono] = await Promise.all([ttf("WorkSans_700Bold.ttf"), ttf("WorkSans_400Regular.ttf"), ttf("DMMono_400Regular.ttf")]);
  return [
    { name: "WorkB", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Work", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

const svgUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export function OgAspa({ width = 84, color = brand.red }: { width?: number; color?: string }) {
  const height = Math.round((width * 144) / 204);
  const src = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ASPA_VIEWBOX}" width="${width}" height="${height}"><path fill="${color}" fill-rule="evenodd" d="${ASPA}"/></svg>`);
  // eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img>
  return <img src={src} width={width} height={height} alt="" />;
}

/** Filete a todo el ancho (1200 px) sobre el borde inferior. */
export function OgFilete({ bottom = 0 }: { bottom?: number }) {
  const src = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 46" width="1200" height="46"><path fill="#fff" d="M1200 24H744L716 8L697 15L671 0H0V11H668L696 27L715 20L741 35H1200Z"/><path fill="${brand.red}" d="M1200 40H740L714 25L695 32L667 16H0V22H665L694 39L713 32L738 46H1200Z"/></svg>`);
  // eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img>
  return <img src={src} width={1200} height={46} alt="" style={{ position: "absolute", left: 0, bottom }} />;
}
