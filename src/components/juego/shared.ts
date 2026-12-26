import type { Stage } from "@/domain/juego/stages";
import type { WpState } from "@/domain/juego/sim";
import { fill, type GameT } from "@/i18n/juego";

export type StageResult = { time: number; penalty: number; total: number; wps: WpState[]; resets: number; speeding: number };

export function stageName(s: Stage, t: GameT) {
  return s.number === null ? t.training : s.number === 0 ? t.prologue : fill(t.stage, { n: s.number });
}
export function stageRoute(s: Stage, t: GameT) {
  if (!s.from || !s.to) return t.themes[s.theme];
  const n = (c: string) => (c === "Refuge" ? t.refuge : c);
  return s.from === s.to ? n(s.from) : `${n(s.from)} → ${n(s.to)}`;
}
export function clock(sec: number) {
  const d = Math.max(0, Math.round(sec * 10)), m = Math.floor(d / 600), s = (d % 600) / 10;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}

/** Mejores tiempos, solo en este dispositivo. */
const KEY = "acm.juego.v1", EVENT = "acm-juego";
export const readBestRaw = () => { try { return localStorage.getItem(KEY) ?? "{}"; } catch { return "{}"; } };
export function parseBest(raw: string): Record<string, number> {
  try { const v: unknown = JSON.parse(raw); return v && typeof v === "object" ? (v as Record<string, number>) : {}; } catch { return {}; }
}
/** Guarda el tiempo si mejora. Devuelve true si es récord sobre un tiempo anterior o el primero. */
export function saveBest(id: string, total: number) {
  const all = parseBest(readBestRaw());
  if (typeof all[id] === "number" && all[id] <= total) return false;
  all[id] = Math.round(total * 10) / 10;
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* modo privado */ }
  window.dispatchEvent(new Event(EVENT));
  return true;
}
export function onBest(cb: () => void) {
  window.addEventListener(EVENT, cb); window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}
