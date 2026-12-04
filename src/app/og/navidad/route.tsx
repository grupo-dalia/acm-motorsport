import { ImageResponse } from "next/og";
import { catalog } from "@/integrations/commerce";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Vista previa de la campaña de Navidad (1200×630) para WhatsApp, Instagram y el correo.
 * Estilo de marca ACM: azul marino, rojo, Barlow Condensed cursiva. Las camisetas salen de Printful.
 */
export const revalidate = 3600;

const SHIRTS = ["camiseta-mas-gas-menos-drama", "camiseta-mas-barro-menos-asfalto"];

const file = (p: string) => readFile(join(process.cwd(), "public/og", p));

export async function GET() {
  const [black, body, ...products] = await Promise.all([
    file("fonts/barlow-condensed-latin-900-italic.woff"),
    file("fonts/barlow-latin-600-normal.woff"),
    ...SHIRTS.map((s) => catalog.getProductBySlug(s).catch(() => null)),
  ]);
  const shirts = products.map((p) => (p?.images ? Object.values(p.images)[0]?.[0] : undefined)).filter(Boolean) as string[];

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          position: "relative",
          background: "radial-gradient(circle at 78% 30%, #1d3fa6, #132e86 30%, #0a1a52 62%, #050c25)",
          fontFamily: "Barlow",
          color: "#ffffff",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: "#e3141e" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 0 0 72px", width: 640 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", background: "#e3141e", padding: "8px 22px", transform: "skewX(-14deg)", fontFamily: "BarlowC", fontSize: 30, letterSpacing: 3 }}>
            NAVIDAD Y REYES
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontFamily: "BarlowC", fontSize: 104, lineHeight: 0.9 }}>
            <span>REGALA</span>
            <span style={{ color: "#e3141e" }}>GASOLINA</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
            <div style={{ width: 70, height: 12, background: "#e3141e", transform: "skewX(-30deg)" }} />
            <div style={{ width: 140, height: 12, background: "#f7c600", transform: "skewX(-30deg)" }} />
            <div style={{ width: 70, height: 12, background: "#e3141e", transform: "skewX(-30deg)" }} />
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 34, color: "#c9d3ee" }}>Envío gratis hasta Reyes</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 32 }}>Para Reyes, pide antes del 16 de dic.</div>
        </div>
        {shirts.map((src, i) => (
          <div
            key={src}
            style={{
              position: "absolute",
              left: i === 0 ? 700 : 880,
              top: i === 0 ? 70 : 200,
              width: 320,
              height: 340,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#ffffff",
              borderRadius: 22,
              border: "5px solid #e3141e",
              transform: i === 0 ? "rotate(-4deg)" : "rotate(4deg)",
              boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
            <img src={src} width={300} height={300} alt="" style={{ objectFit: "contain" }} />
          </div>
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, display: "flex", alignItems: "center", background: "rgba(3,8,26,0.92)", borderTop: "3px solid #e3141e" }}>
          <div style={{ display: "flex", height: "100%", alignItems: "center", background: "#e3141e", padding: "0 30px 0 40px", fontFamily: "BarlowC", fontSize: 30, letterSpacing: 2 }}>ACMMOTORSPORT.COM</div>
          <div style={{ display: "flex", marginLeft: 28, fontFamily: "BarlowC", fontSize: 28, letterSpacing: 2, color: "#f7c600" }}>CAMISETAS Y SUDADERAS DEL EQUIPO</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "BarlowC", data: black, weight: 900, style: "italic" },
        { name: "Barlow", data: body, weight: 600, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    },
  );
}
