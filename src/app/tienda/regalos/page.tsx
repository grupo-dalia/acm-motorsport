import { GiftsPage, giftsMetadata } from "@/components/shop/pages/gifts-page";

/** Colección "Regalos" (búsquedas "regalo para piloto de rally", "camiseta 4x4 regalo"…). Textos en src/i18n/gifts.ts. */
export const generateMetadata = () => giftsMetadata("es");

export default function Page() {
  return <GiftsPage locale="es" />;
}
