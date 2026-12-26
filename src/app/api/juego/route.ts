import { NextResponse } from "next/server";
import { z } from "zod";
import { buildCourse } from "@/domain/juego/course";
import { minimumTenths, rankedStage, validName, type Score } from "@/domain/juego/ranking";
import { madridDate, stageById } from "@/domain/juego/stages";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { db } from "@/lib/supabase/service";

/**
 * Ranking del juego. Tabla y función en supabase/migrations/0010_juego_ranking.sql.
 * Sin Supabase (o sin la migración) responde 503 y el juego esconde el ranking.
 * Las vistas previas escriben con el prefijo "prueba:" para no ensuciar el ranking de verdad.
 */
const production = process.env.VERCEL_ENV === "production";
const rowKey = (stage: string) => (production ? stage : `prueba:${stage}`);

async function top(stage: string): Promise<Score[] | null> {
  const { data, error } = (await db()?.from("juego_tiempos").select("name,tenths").eq("stage", rowKey(stage)).order("tenths").order("at").limit(10)) ?? { data: null, error: true };
  return error ? null : (data as Score[]);
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("etapa") ?? "";
  if (id.length > 20 || !stageById(id)) return NextResponse.json({ ok: false }, { status: 404 });
  const list = await top(id);
  if (!list) return NextResponse.json({ ok: false }, { status: 503 });
  // La CDN responde a casi todos: como mucho, una consulta a la base de datos cada 20 s por etapa.
  return NextResponse.json({ top: list }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=20, stale-while-revalidate=60" } });
}

const schema = z.object({ stage: z.string().max(20), player: z.uuid(), name: z.string().refine(validName), tenths: z.number().int().min(300).max(36000) });

export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, "juego"), 12).ok) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 422 });
  const { stage: id, player, name, tenths } = parsed.data;
  const stage = production ? rankedStage(id, madridDate()) : stageById(id);
  if (!stage || tenths < minimumTenths(buildCourse(stage).length)) return NextResponse.json({ ok: false }, { status: 422 });
  const supa = db();
  if (!supa) return NextResponse.json({ ok: false }, { status: 503 });
  const { data, error } = await supa.rpc("juego_guardar", { p_stage: rowKey(id), p_player: player, p_name: name, p_tenths: tenths });
  const list = error ? null : await top(id);
  if (!list) { if (error) console.error("[juego]", error.message); return NextResponse.json({ ok: false }, { status: 503 }); }
  return NextResponse.json({ top: list, rank: (data as number | null) ?? null });
}
