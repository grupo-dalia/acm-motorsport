import { hashString } from "./random";

/**
 * Etapas del juego. Lo único real es público: ciudades, fecha y km cronometrados
 * (los mismos que en content/news/dakar-2027-portugal-marruecos.md). El trazado, NO:
 * la organización lo reparte justo antes de salir, así que aquí se genera por código.
 * Si cambian las ciudades o los km, se corrige aquí y ya está.
 */
export type ThemeId = "algarve" | "steppe" | "hamada" | "atlas" | "sahara" | "palmeral";

export type Stage = {
  id: string;
  /** Día en que se abre (hora de Madrid). */
  date: string;
  kind: "race" | "training";
  /** 0 = prólogo. En los entrenamientos, null. */
  number: number | null;
  from: string | null;
  to: string | null;
  /** Km cronometrados de la etapa real. */
  km: number | null;
  theme: ThemeId;
  /** Rumbo general en grados. */
  bearing: number;
  /** Metros que se conducen en el juego. */
  length: number;
  seed: number;
  /** Tramos fuera de pista (solo CAP). */
  offPiste: number;
  /** Camisetas que pegan con la etapa; se enseña la primera que esté a la venta. */
  products: string[];
};

const themeProducts: Record<ThemeId, string[]> = {
  algarve: ["camiseta-mas-barro-menos-asfalto", "camiseta-ruta-al-atardecer-4x4"],
  steppe: ["camiseta-beyond-the-road-4x4", "camiseta-overland-division-4x4"],
  hamada: ["camiseta-sin-miedo-a-la-arena-4x4", "camiseta-dunas-retro-4x4"],
  atlas: ["camiseta-ruta-al-atardecer-4x4", "camiseta-ficha-tecnica-4x4"],
  sahara: ["camiseta-dune-king-4x4", "camiseta-sin-miedo-a-la-arena-4x4"],
  palmeral: ["camiseta-sol-naciente-4x4", "camiseta-racing-culture-acm"],
};
const anyProduct = ["camiseta-dune-king-4x4", "camiseta-racing-culture-acm", "camiseta-mas-gas-menos-drama"];

function race(number: number, day: number, from: string, to: string, km: number, theme: ThemeId, bearing: number, offPiste: number): Stage {
  return {
    id: number === 0 ? "p" : String(number),
    date: `2027-01-${String(day).padStart(2, "0")}`,
    kind: "race", number, from, to, km, theme, bearing, offPiste,
    length: Math.round(2000 + 1900 * (km / 500)),
    seed: hashString(`acm-2027-${number}`),
    products: [...themeProducts[theme], ...anyProduct],
  };
}

export const raceStages: Stage[] = [
  race(0, 9, "Portimão", "Portimão", 29, "algarve", 20, 0),
  race(1, 10, "Portimão", "Portimão", 100, "algarve", 335, 0),
  race(2, 12, "Nador", "Bouarfa", 390, "steppe", 163, 1),
  race(3, 13, "Bouarfa", "Bouarfa", 410, "steppe", 250, 1),
  race(4, 14, "Bouarfa", "Zagora", 490, "hamada", 237, 2),
  race(5, 15, "Zagora", "Zagora", 365, "sahara", 200, 3),
  race(6, 16, "Zagora", "Agadir", 365, "atlas", 272, 0),
  race(7, 18, "Agadir", "Smara", 500, "hamada", 207, 2),
  race(8, 19, "Smara", "Refuge", 355, "sahara", 190, 3),
  race(9, 20, "Refuge", "Smara", 390, "sahara", 12, 3),
  race(10, 21, "Smara", "Smara", 470, "hamada", 120, 3),
  race(11, 22, "Smara", "Marrakech", 455, "atlas", 33, 1),
  race(12, 23, "Marrakech", "Marrakech", 22, "palmeral", 60, 0),
];

const themes: ThemeId[] = ["steppe", "sahara", "algarve", "hamada", "atlas", "palmeral"];

/** Entrenamiento del día: hay uno por fecha, para los días sin etapa de carrera (antes, durante y después). */
export function trainingStage(date: string): Stage {
  const seed = hashString(`acm-entreno-${date}`);
  const day = Math.round(Date.parse(`${date}T00:00:00Z`) / 86400000);
  const theme = themes[((day % themes.length) + themes.length) % themes.length]!;
  return {
    id: `e-${date}`, date, kind: "training", number: null, from: null, to: null, km: null, theme,
    bearing: seed % 360, length: 2200 + (seed % 700), seed,
    offPiste: theme === "sahara" ? 2 : theme === "hamada" || theme === "steppe" ? 1 : 0,
    products: [...themeProducts[theme], ...anyProduct],
  };
}

/** Fecha de hoy en Madrid (AAAA-MM-DD). */
export function madridDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function stageOfDay(date: string): Stage {
  return raceStages.find((s) => s.date === date) ?? trainingStage(date);
}

export const isOpen = (s: Stage, today: string) => s.date <= today;

export function stageById(id: string): Stage | null {
  const m = /^e-(\d{4}-\d{2}-\d{2})$/.exec(id);
  if (m) return Number.isNaN(Date.parse(`${m[1]}T00:00:00Z`)) ? null : trainingStage(m[1]!);
  return raceStages.find((s) => s.id === id) ?? null;
}
