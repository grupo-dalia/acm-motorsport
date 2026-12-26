import { Tees4x4Page, tees4x4Metadata } from "@/components/shop/pages/tees-4x4-page";

/** Colección "Camisetas 4x4" (búsquedas "camisetas 4x4", "camiseta todoterreno"…). Textos en src/i18n/tees-4x4.ts. */
export const generateMetadata = () => tees4x4Metadata("es");

export default function Page() {
  return <Tees4x4Page locale="es" />;
}
