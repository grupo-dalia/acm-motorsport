export const newsCategories = {
  "objetivo-dakar": "Objetivo Dakar",
  "rally-raid": "Rally raid y Dakar",
  taller: "Taller y técnica",
  overland: "Overland y equipamiento",
  "sim-racing": "Sim racing",
} as const;

export const newsCategoriesEn: Record<keyof typeof newsCategories, string> = {
  "objetivo-dakar": "Road to Dakar",
  "rally-raid": "Rally raid and Dakar",
  taller: "Workshop and tech",
  overland: "Overland and gear",
  "sim-racing": "Sim racing",
};
