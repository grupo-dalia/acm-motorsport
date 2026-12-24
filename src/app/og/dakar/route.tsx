import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { campaigns } from "@/content/pricing";

/**
 * Vista previa de la campaña Dakar 2027 (1200×630) para WhatsApp, Telegram, X… en los 6 idiomas (?lang=pt…).
 * Estilo de marca ACM: azul marino, rojo, Barlow Condensed cursiva, marco de cámara con esquinas rojas.
 * Foto propia del Pajero (copia reducida de public/media/pajero-polvo-garrotxa.jpg). Sin logos de la carrera: solo el nombre de la prueba en texto.
 */
export const revalidate = 86400;

const T = {
  es: { kicker: "DAKAR 2027", l1: "−10 % EN", l2: "TODA LA TIENDA", sub: "Mientras dure la carrera", dates: "Del 9 al 23 de enero", strip: "CAMISETAS Y SUDADERAS DEL EQUIPO" },
  en: { kicker: "DAKAR 2027", l1: "−10% ON", l2: "THE WHOLE SHOP", sub: "While the race is on", dates: "9 to 23 January", strip: "TEAM T-SHIRTS AND HOODIES" },
  pt: { kicker: "DAKAR 2027", l1: "−10 % EM", l2: "TODA A LOJA", sub: "Enquanto durar a prova", dates: "De 9 a 23 de janeiro", strip: "T-SHIRTS E SWEATS DA EQUIPA" },
  fr: { kicker: "DAKAR 2027", l1: "−10 % SUR", l2: "TOUTE LA BOUTIQUE", sub: "Pendant toute la course", dates: "Du 9 au 23 janvier", strip: "T-SHIRTS ET SWEATS DE L’ÉQUIPE" },
  it: { kicker: "DAKAR 2027", l1: "−10% SU", l2: "TUTTO IL NEGOZIO", sub: "Per tutta la gara", dates: "Dal 9 al 23 gennaio", strip: "T-SHIRT E FELPE DEL TEAM" },
  de: { kicker: "DAKAR 2027", l1: "−10 % AUF", l2: "DEN GANZEN SHOP", sub: "Solange die Rallye läuft", dates: "9. bis 23. Januar", strip: "T-SHIRTS UND HOODIES DES TEAMS" },
} as const;

type OgLang = keyof typeof T;

const file = (p: string) => readFile(join(process.cwd(), "public/og", p));
const percent = campaigns.find((c) => c.id === "dakar-2027")?.percent ?? 10;

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("lang");
  const t = T[(q && q in T ? q : "es") as OgLang];
  const [black, body, photo] = await Promise.all([
    file("fonts/barlow-condensed-latin-900-italic.woff"),
    file("fonts/barlow-latin-600-normal.woff"),
    file("dakar-pajero.jpg"),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const l1 = t.l1.replace("10", String(percent));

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
        <div style={{ display: "flex", flexDirection: "column", padding: "60px 0 0 72px", width: 600 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", background: "#e3141e", padding: "8px 22px", transform: "skewX(-14deg)", fontFamily: "BarlowC", fontSize: 30, letterSpacing: 4 }}>
            {t.kicker}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontFamily: "BarlowC", fontSize: 92, lineHeight: 0.92, textShadow: "0 4px 18px rgba(0,0,0,0.45)" }}>
            <span>{l1}</span>
            <span style={{ color: "#e3141e", fontSize: t.l2.length > 15 ? 70 : 88 }}>{t.l2}</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
            <div style={{ width: 70, height: 12, background: "#e3141e", transform: "skewX(-30deg)" }} />
            <div style={{ width: 140, height: 12, background: "#f7c600", transform: "skewX(-30deg)" }} />
            <div style={{ width: 70, height: 12, background: "#e3141e", transform: "skewX(-30deg)" }} />
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#c9d3ee" }}>{t.sub}</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 34 }}>{t.dates}</div>
        </div>
        <div style={{ position: "absolute", left: 650, top: 92, width: 500, height: 300, display: "flex", border: "4px solid #ffffff", transform: "rotate(2deg)", boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
          <img src={src} width={492} height={292} alt="" style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", left: -12, top: -12, width: 46, height: 46, borderLeft: "8px solid #e3141e", borderTop: "8px solid #e3141e" }} />
          <div style={{ position: "absolute", right: -12, bottom: -12, width: 46, height: 46, borderRight: "8px solid #e3141e", borderBottom: "8px solid #e3141e" }} />
          <div style={{ position: "absolute", left: 18, bottom: -26, display: "flex", alignItems: "center", gap: 10, background: "#0a1a44", padding: "6px 16px", fontFamily: "BarlowC", fontSize: 24, letterSpacing: 2 }}>
            <div style={{ display: "flex", flexDirection: "column", width: 30, height: 20 }}>
              <div style={{ height: 5, background: "#e3141e" }} />
              <div style={{ height: 10, background: "#f7c600" }} />
              <div style={{ height: 5, background: "#e3141e" }} />
            </div>
            OBJETIVO DAKAR
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, display: "flex", alignItems: "center", background: "rgba(3,8,26,0.92)", borderTop: "3px solid #e3141e" }}>
          <div style={{ display: "flex", height: "100%", alignItems: "center", background: "#e3141e", padding: "0 30px 0 40px", fontFamily: "BarlowC", fontSize: 30, letterSpacing: 2 }}>ACMMOTORSPORT.COM</div>
          <div style={{ display: "flex", marginLeft: 28, fontFamily: "BarlowC", fontSize: 28, letterSpacing: 2, color: "#f7c600" }}>{t.strip}</div>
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
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" },
    },
  );
}
