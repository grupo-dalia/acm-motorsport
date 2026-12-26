import { isOpen, stageById, type Stage } from "./stages";

export type Score = { name: string; tenths: number };
export type Board = { top: Score[]; rank?: number | null };

/** Tres letras dan para poco, pero para alguna burrada sí. */
const BANNED = new Set(["CUM", "FAG", "KKK", "NIG", "SEX", "TIT", "ASS", "FUK", "FUC", "FCK", "SHT", "COK", "DIK", "PIS", "PUT", "CON", "PUS", "ANO", "PEO", "KAK", "CAC", "NAZ", "SS1", "H88", "A88", "ETA", "FDP", "HDP", "SUX", "VAG", "PTA", "MRD", "PIJ", "POL", "CAZ", "FIG", "CUL", "PDE", "PD1", "SAU", "HUR"]);
export const cleanName = (s: string) => s.normalize("NFD").replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 3);
export const validName = (s: string) => /^[A-Z0-9]{3}$/.test(s) && !BANNED.has(s);

/** Etapas que admiten tiempos hoy: las de carrera abiertas y el entrenamiento de hoy o de ayer (por si se acaba pasada la medianoche). */
export function rankedStage(id: string, today: string): Stage | null {
  const s = stageById(id);
  if (!s || !isOpen(s, today)) return null;
  if (s.kind === "training" && Date.parse(today) - Date.parse(s.date) > 86400000) return null;
  return s;
}
/** Ni el piloto automático baja de aquí: por debajo, el tiempo es inventado. */
export const minimumTenths = (length: number) => Math.round((length / 28) * 10);
