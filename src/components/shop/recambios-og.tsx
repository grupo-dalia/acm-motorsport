import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OgAspa, OgFilete, ogFonts } from "@/lib/og-brand";

export const recambiosOgSize = { width: 1200, height: 630 };

const dataUrl = async (path: string, type: string) => `data:${type};base64,${(await readFile(join(process.cwd(), "public", path))).toString("base64")}`;

/** Vista previa del enlace de /tienda/recambios: ACM × Euro4x4parts, con el Pajero bajo el arco de Euro4x4parts. */
export async function recambiosOgImage() {
  const [fonts, photo, e4x, mitsu, lada] = await Promise.all([
    ogFonts(),
    dataUrl("media/selva-salida-euro4x4parts.jpg", "image/jpeg"),
    dataUrl("sponsors/euro4x4parts-blanco.svg", "image/svg+xml"),
    dataUrl("marcas/mitsubishi.svg", "image/svg+xml"),
    dataUrl("marcas/lada.svg", "image/svg+xml"),
  ]);
  const { width: W, height: H } = recambiosOgSize;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#fff", fontFamily: "Work", background: "#102745" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
        <img src={photo} width={620} height={H} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover", objectPosition: "70% 50%" }} alt="" />
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", backgroundImage: "linear-gradient(90deg, #102745 0%, #102745 48.4%, rgba(16,39,69,0) 66%)" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: W, height: 200, display: "flex", backgroundImage: "linear-gradient(0deg, #102745 0%, #102745 42%, rgba(16,39,69,0) 100%)" }} />
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex", alignItems: "center", gap: 32 }}>
          <OgAspa width={102} />
          <div style={{ width: 1, height: 56, background: "rgba(255,255,255,0.35)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
          <img src={e4x} width={230} height={46} alt="Euro4x4parts" />
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 118, display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <span style={{ fontFamily: "Mono", fontSize: 24, color: "#D6BE93" }}>Recambios 4x4</span>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 16, fontFamily: "WorkB", fontSize: 60, lineHeight: 1.02, letterSpacing: -2.6 }}>
            <span style={{ whiteSpace: "nowrap" }}>Lo que montamos</span>
            <span>en el taller</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
            <img src={mitsu} width={46} height={40} alt="" />
            <span style={{ fontSize: 26, color: "#cfd6e0" }}>Pajero</span>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
            <img src={lada} width={110} height={40} alt="" />
            <span style={{ fontSize: 26, color: "#cfd6e0" }}>Niva</span>
          </div>
        </div>
        <OgFilete bottom={28} />
      </div>
    ),
    { ...recambiosOgSize, fonts },
  );
}
