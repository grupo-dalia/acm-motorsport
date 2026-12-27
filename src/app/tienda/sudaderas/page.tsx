import { HoodiesPage, hoodiesMetadata } from "@/components/shop/pages/hoodies-page";

/** Colección "Sudaderas" (búsquedas "sudaderas 4x4", "sudadera rally", "sudadera motor"…). Textos en src/i18n/hoodies.ts. */
export const generateMetadata = () => hoodiesMetadata("es");

export default function Page() {
  return <HoodiesPage locale="es" />;
}
