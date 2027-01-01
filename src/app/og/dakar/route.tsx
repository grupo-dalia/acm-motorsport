import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OgAspa, OgFilete, ogFonts } from "@/lib/og-brand";
import { campaigns } from "@/content/pricing";

/**
 * Vista previa de la campaña Dakar 2027 (1200×630) para WhatsApp, Telegram, X… en los 6 idiomas (?lang=pt…).
 * Identidad 2027: medianoche, aspa y filete, Work Sans y DM Mono.
 * Foto propia del Pajero (copia reducida de public/media/pajero-polvo-garrotxa.jpg). Sin logos de la carrera: solo el nombre de la prueba en texto.
 */
export const revalidate = 86400;

const T = {
  es: { kicker: "DAKAR 2027", l1: "−10 % EN", l2: "TODA LA TIENDA", sub: "Mientras dure la carrera", dates: "Del 9 al 23 de enero" },
  en: { kicker: "DAKAR 2027", l1: "−10% ON", l2: "THE WHOLE SHOP", sub: "While the race is on", dates: "9 to 23 January" },
  pt: { kicker: "DAKAR 2027", l1: "−10 % EM", l2: "TODA A LOJA", sub: "Enquanto durar a prova", dates: "De 9 a 23 de janeiro" },
  fr: { kicker: "DAKAR 2027", l1: "−10 % SUR", l2: "TOUTE LA BOUTIQUE", sub: "Pendant toute la course", dates: "Du 9 au 23 janvier" },
  it: { kicker: "DAKAR 2027", l1: "−10% SU", l2: "TUTTO IL NEGOZIO", sub: "Per tutta la gara", dates: "Dal 9 al 23 gennaio" },
  de: { kicker: "DAKAR 2027", l1: "−10 % AUF", l2: "DEN GANZEN SHOP", sub: "Solange die Rallye läuft", dates: "9. bis 23. Januar" },
} as const;

type OgLang = keyof typeof T;

const file = (p: string) => readFile(join(process.cwd(), "public/og", p));
const percent = campaigns.find((c) => c.id === "dakar-2027")?.percent ?? 10;

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("lang");
  const t = T[(q && q in T ? q : "es") as OgLang];
  const [fonts, photo] = await Promise.all([ogFonts(), file("dakar-pajero.jpg")]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const l1 = t.l1.replace("10", String(percent));

  const size = Math.min(84, Math.floor(560 / (Math.max(l1.length, t.l2.length) * 0.7)));

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", background: "#102745", fontFamily: "Work", color: "#ffffff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
        <img src={src} width={520} height={630} alt="" style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 180, display: "flex", backgroundImage: "linear-gradient(0deg, #102745 0%, #102745 45%, rgba(16,39,69,0) 100%)" }} />
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex", alignItems: "center", gap: 28 }}>
          <OgAspa width={102} />
          <span style={{ fontFamily: "Mono", fontSize: 28, color: "#D6BE93" }}>{t.kicker}</span>
        </div>
        <div style={{ position: "absolute", left: 64, top: 190, display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "WorkB", fontSize: size, lineHeight: 1.04 }}>
            <span style={{ whiteSpace: "nowrap" }}>{l1}</span>
            <span style={{ whiteSpace: "nowrap" }}>{t.l2}</span>
          </div>
          <span style={{ marginTop: 26, fontSize: 32, color: "#cfd6e0" }}>{t.sub}</span>
          <span style={{ marginTop: 10, fontFamily: "Mono", fontSize: 30 }}>{t.dates}</span>
        </div>
        <span style={{ position: "absolute", left: 64, bottom: 96, fontFamily: "Mono", fontSize: 22, color: "#D6BE93" }}>acmmotorsport.com</span>
        <OgFilete bottom={28} />
      </div>
    ),
    { width: 1200, height: 630, fonts, headers: { "Cache-Control": "public, max-age=86400, s-maxage=86400" } },
  );
}
