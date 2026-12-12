export const newsCategories = {
  "objetivo-dakar": "Objetivo Dakar",
  "rally-raid": "Rally raid y Dakar",
  taller: "Taller y técnica",
  overland: "Overland y equipamiento",
  "sim-racing": "Sim racing",
} as const;

export const newsCategoriesI18n: Record<"pt" | "fr" | "it" | "de", Record<keyof typeof newsCategories, string>> = {
  pt: { "objetivo-dakar": "Caminho para o Dakar", "rally-raid": "Rali raid e Dakar", taller: "Oficina e técnica", overland: "Overland e equipamento", "sim-racing": "Sim racing" },
  fr: { "objetivo-dakar": "Route du Dakar", "rally-raid": "Rallye-raid et Dakar", taller: "Atelier et technique", overland: "Overland et équipement", "sim-racing": "Sim racing" },
  it: { "objetivo-dakar": "Strada per la Dakar", "rally-raid": "Rally raid e Dakar", taller: "Officina e tecnica", overland: "Overland e attrezzatura", "sim-racing": "Sim racing" },
  de: { "objetivo-dakar": "Weg zur Dakar", "rally-raid": "Rallye Raid und Dakar", taller: "Werkstatt und Technik", overland: "Overland und Ausrüstung", "sim-racing": "Sim Racing" },
};

export function categoryLabel(locale: string, cat: keyof typeof newsCategories): string {
  if (locale === "en") return newsCategoriesEn[cat];
  if (locale in newsCategoriesI18n) return newsCategoriesI18n[locale as keyof typeof newsCategoriesI18n][cat];
  return newsCategories[cat];
}

export const newsCategoriesEn: Record<keyof typeof newsCategories, string> = {
  "objetivo-dakar": "Road to Dakar",
  "rally-raid": "Rally raid and Dakar",
  taller: "Workshop and tech",
  overland: "Overland and gear",
  "sim-racing": "Sim racing",
};
