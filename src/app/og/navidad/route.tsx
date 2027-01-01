import { ImageResponse } from "next/og";
import { catalog } from "@/integrations/commerce";
import { OgAspa, OgFilete, ogFonts } from "@/lib/og-brand";

/**
 * Vista previa de la campaña de Navidad (1200×630) para WhatsApp, Instagram y el correo.
 * Identidad 2027: medianoche, aspa y filete, Work Sans y DM Mono. Las camisetas salen de Printful.
 */
export const revalidate = 3600;

const SHIRTS = ["camiseta-mas-gas-menos-drama", "camiseta-mas-barro-menos-asfalto"];

export async function GET() {
  const [fonts, ...products] = await Promise.all([ogFonts(), ...SHIRTS.map((s) => catalog.getProductBySlug(s).catch(() => null))]);
  const shirts = products.map((p) => (p?.images ? Object.values(p.images)[0]?.[0] : undefined)).filter(Boolean) as string[];

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", background: "#102745", fontFamily: "Work", color: "#ffffff" }}>
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex", alignItems: "center", gap: 28 }}>
          <OgAspa width={102} />
          <span style={{ fontFamily: "Mono", fontSize: 28, color: "#D6BE93" }}>NAVIDAD Y REYES</span>
        </div>
        <div style={{ position: "absolute", left: 64, top: 190, display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "WorkB", fontSize: 88, lineHeight: 1.02 }}>
            <span>REGALA</span>
            <span>GASOLINA</span>
          </div>
          <span style={{ marginTop: 26, fontSize: 32, color: "#cfd6e0" }}>Envío gratis hasta Reyes</span>
          <span style={{ marginTop: 10, fontSize: 30 }}>Para Reyes, pide antes del 16 de dic.</span>
        </div>
        {shirts.map((src, i) => (
          <div key={src} style={{ position: "absolute", left: 660 + i * 250, top: 120, width: 236, height: 320, display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
            <img src={src} width={224} height={300} alt="" style={{ objectFit: "contain" }} />
          </div>
        ))}
        <span style={{ position: "absolute", left: 64, bottom: 96, fontFamily: "Mono", fontSize: 22, color: "#D6BE93" }}>acmmotorsport.com</span>
        <OgFilete bottom={28} />
      </div>
    ),
    { width: 1200, height: 630, fonts, headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" } },
  );
}
