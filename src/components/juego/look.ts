import type { ThemeId } from "@/domain/juego/stages";

/** Colores y luz de cada zona. Los nombres de color son los del terreno real, no los de la marca. */
export type Look = {
  ground: string; ground2: string; rock: string; sand: string; road: string;
  bush: string; leaf: string;
  skyTop: string; skyLow: string; haze: string; sun: string;
  /** Altura y rumbo del sol, en grados. */
  sunAlt: number; sunAz: number;
  sunPower: number; ambient: number;
  density: number;
  mountains: number; mountain: string;
  dust: string;
};

export const looks: Record<ThemeId, Look> = {
  algarve: { ground: "#a08a5c", ground2: "#87865a", rock: "#a8683f", sand: "#c98d56", road: "#c08a62", bush: "#7d8650", leaf: "#3f5a2c", skyTop: "#3f7fc0", skyLow: "#bcd8ea", haze: "#c9dbe2", sun: "#fff0d2", sunAlt: 38, sunAz: 140, sunPower: 1.75, ambient: 0.62, density: 0.0019, mountains: 0.5, mountain: "#7d98a6", dust: "#d79c6c" },
  steppe: { ground: "#b3935f", ground2: "#998552", rock: "#7d6650", sand: "#cfa972", road: "#d3b182", bush: "#a5a062", leaf: "#68723c", skyTop: "#3b78bd", skyLow: "#cfdfe6", haze: "#d9dcd2", sun: "#fff3da", sunAlt: 46, sunAz: 165, sunPower: 1.7, ambient: 0.62, density: 0.0015, mountains: 0.8, mountain: "#93a0a8", dust: "#dcc096" },
  hamada: { ground: "#a87c50", ground2: "#8d6846", rock: "#5b4538", sand: "#d6a26a", road: "#cda67a", bush: "#989058", leaf: "#5d7238", skyTop: "#4a7fb5", skyLow: "#ecd6b4", haze: "#ead3b2", sun: "#ffe8c4", sunAlt: 26, sunAz: 235, sunPower: 1.95, ambient: 0.55, density: 0.0017, mountains: 0.7, mountain: "#a58e80", dust: "#e2b27c" },
  atlas: { ground: "#a07a5e", ground2: "#866a53", rock: "#6b4335", sand: "#c48d61", road: "#c69d78", bush: "#8f8a55", leaf: "#53682f", skyTop: "#2f6cb3", skyLow: "#c5d9e6", haze: "#cdd5d6", sun: "#ffeccb", sunAlt: 34, sunAz: 120, sunPower: 1.85, ambient: 0.56, density: 0.0015, mountains: 1.7, mountain: "#8a8791", dust: "#d3a47c" },
  sahara: { ground: "#cba272", ground2: "#bb9266", rock: "#80604a", sand: "#dcab74", road: "#d6b286", bush: "#a39a62", leaf: "#6a773e", skyTop: "#4f86b8", skyLow: "#f3d9ae", haze: "#f1d6ac", sun: "#ffe3b8", sunAlt: 21, sunAz: 250, sunPower: 2.1, ambient: 0.52, density: 0.0017, mountains: 0.25, mountain: "#c4a78a", dust: "#ecc08a" },
  palmeral: { ground: "#b98f69", ground2: "#a3855f", rock: "#8a5f45", sand: "#d3a06b", road: "#d6a579", bush: "#8b8f52", leaf: "#4c6c30", skyTop: "#4f7fc0", skyLow: "#f0cfb0", haze: "#ecccb0", sun: "#ffe6c6", sunAlt: 24, sunAz: 100, sunPower: 1.95, ambient: 0.56, density: 0.0016, mountains: 1.5, mountain: "#a99aa6", dust: "#dfb68c" },
};
