import { StarlinkPage, starlinkMetadata } from "@/components/starlink/starlink-page";

/**
 * Página de aterrizaje del referido de Starlink, pensada para búsquedas tipo
 * "starlink 45 euros", "código descuento starlink", "enlace referido starlink".
 * Textos en src/i18n/starlink.ts (6 idiomas).
 */
export const metadata = starlinkMetadata("es");

export default function Page() {
  return <StarlinkPage locale="es" />;
}
