import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { getArticles } from "@/lib/news";
import { href, locales } from "@/i18n/config";
import { INDEXNOW_ENDPOINT, indexNowBody, urlsToSubmit } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

/**
 * Aviso diario a IndexNow (cron de vercel.json). Solo en producción y solo lo llama el cron de Vercel
 * (con CRON_SECRET, "Authorization: Bearer <secreto>"; sin él, se exige su user-agent), como /api/catalogo/revisar.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const allowed = secret ? req.headers.get("authorization") === `Bearer ${secret}` : (req.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (!allowed) return NextResponse.json({ ok: false }, { status: 401 });
  if (process.env.VERCEL_ENV !== "production") return NextResponse.json({ ok: true, sent: 0, reason: "no es producción" });

  const now = new Date();
  const [map, articles] = await Promise.all([
    sitemap(),
    Promise.all(locales.map((l) => getArticles(l))).then((x) => x.flat().filter((a) => !a.draft)),
  ]);
  const urlList = urlsToSubmit({
    now,
    all: map.map((m) => m.url),
    articles: articles.map((a) => ({ url: absoluteUrl(href(a.locale, "news", `/${a.slug}`)), date: a.date, updated: a.updated })),
    pricePages: locales.flatMap((l) => [href(l, "home"), href(l, "shop"), href(l, "tees4x4"), href(l, "hoodies"), href(l, "gifts")]).map((p) => absoluteUrl(p)),
  });
  if (!urlList.length) return NextResponse.json({ ok: true, sent: 0 });

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowBody(siteUrl, urlList)),
      cache: "no-store",
    });
    // 200 y 202 son buenos (202: clave aún sin comprobar). 422/403: URLs de otro dominio o clave no encontrada.
    if (!res.ok) console.error("[indexnow]", res.status, (await res.text()).slice(0, 160));
    return NextResponse.json({ ok: res.ok, status: res.status, sent: urlList.length }, { status: res.ok ? 200 : 502 });
  } catch (e) {
    console.error("[indexnow]", e instanceof Error ? e.message.slice(0, 160) : "error");
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
