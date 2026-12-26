import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { serverEnv } from "@/lib/env";
import { PRINTFUL_TAG, catalogFingerprint, fetchPrintfulCatalog } from "@/integrations/commerce/printful-catalog";

export const dynamic = "force-dynamic";

/**
 * Revisión diaria del catálogo (cron de vercel.json, 04:41 UTC). Compara lo que la web tiene guardado con lo que hay
 * ahora en Printful. Si es igual, no toca nada (cero páginas regeneradas). Si algo ha cambiado (prenda nueva, precio,
 * foto, talla agotada), marca el catálogo como caducado y las páginas se rehacen según se visitan.
 * Solo la llama el cron de Vercel: con CRON_SECRET, Vercel manda "Authorization: Bearer <secreto>"; sin él, se exige su user-agent.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const allowed = secret ? req.headers.get("authorization") === `Bearer ${secret}` : (req.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (!allowed) return NextResponse.json({ ok: false }, { status: 401 });

  const key = serverEnv.PRINTFUL_API_KEY;
  if (!key) return NextResponse.json({ ok: true, changed: false, reason: "sin Printful" });
  try {
    const [saved, now] = await Promise.all([
      fetchPrintfulCatalog(key, serverEnv.PRINTFUL_STORE_ID),
      fetchPrintfulCatalog(key, serverEnv.PRINTFUL_STORE_ID, { fresh: true }),
    ]);
    const changed = catalogFingerprint(saved) !== catalogFingerprint(now);
    if (changed) revalidateTag(PRINTFUL_TAG, "max");
    return NextResponse.json({ ok: true, changed, products: now.length });
  } catch (e) {
    const msg = (e instanceof Error ? e.message : String(e)).replace(/Bearer\s+\S+/g, "").slice(0, 160);
    console.error("[catalogo] revisión diaria", msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 502 });
  }
}
