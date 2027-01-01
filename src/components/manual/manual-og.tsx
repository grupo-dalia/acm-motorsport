import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OgAspa, OgFilete, ogFonts } from "@/lib/og-brand";
import type { ManualVehicle } from "@/content/manual-types";

export const manualOgSize = { width: 1200, height: 630 };

async function photoData(vehicle: ManualVehicle) {
  if (!vehicle.photo) return null;
  try {
    const buf = await readFile(join(process.cwd(), "public", vehicle.basePath, vehicle.photo.file));
    const type = vehicle.photo.file.endsWith(".png") ? "png" : "jpeg";
    return `data:image/${type};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

/**
 * Tarjeta de vista previa (Open Graph) de un manual: aspa, filete, «Manual de taller» y el coche,
 * con su foto si la hay. Es lo que se ve al pegar el enlace en WhatsApp, Telegram o redes.
 */
export async function manualOgImage(vehicle: ManualVehicle) {
  const [fonts, photo] = await Promise.all([ogFonts(), photoData(vehicle)]);
  // Marca en una línea y modelo en otra: Satori no calcula bien el alto de un texto que se parte solo.
  const [line1, ...rest] = vehicle.model.split(" ");
  const line2 = rest.join(" ");
  const { width: W, height: H } = manualOgSize;
  const titleSize = Math.min(88, Math.floor(600 / (Math.max(line1!.length, line2.length) * 0.58)));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#fff", fontFamily: "Work", background: "#102745" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
        {photo && <img src={photo} width={620} height={H} style={{ position: "absolute", right: 0, top: 0, objectFit: "cover" }} alt="" />}
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", backgroundImage: "linear-gradient(90deg, #102745 0%, #102745 48.4%, rgba(16,39,69,0) 66%)" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: W, height: 200, display: "flex", backgroundImage: "linear-gradient(0deg, #102745 0%, #102745 42%, rgba(16,39,69,0) 100%)" }} />
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex" }}><OgAspa width={102} /></div>
        <div style={{ position: "absolute", left: 64, bottom: 126, display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <span style={{ fontFamily: "Mono", fontSize: 24, color: "#D6BE93" }}>Manual de taller interactivo</span>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontFamily: "WorkB", fontSize: titleSize, lineHeight: 1, letterSpacing: -titleSize * 0.04 }}>
            <span>{line1}</span>
            {line2 && <span>{line2}</span>}
          </div>
          <span style={{ fontFamily: "Mono", fontSize: 26, marginTop: 22 }}>{vehicle.chassis} / {vehicle.years}</span>
          <span style={{ fontSize: 24, marginTop: 10, color: "#cfd6e0" }}>Aprietes, capacidades y paso a paso</span>
        </div>
        <OgFilete bottom={28} />
      </div>
    ),
    { ...manualOgSize, fonts },
  );
}
