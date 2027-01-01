/**
 * Identidad ACM 2027. Fuente de verdad: el manual de marca (pack ACM_Identidad_2027).
 * Los trazados son los maestros del manual: no se redibujan ni se deforman.
 */
export const brand = {
  carbon: "#141618",
  red: "#ED352C",
  midnight: "#102745",
  sand: "#D6BE93",
  white: "#FFFFFF",
} as const;

/** Cruz de San Andrés. viewBox del maestro: proporción 204 × 144. */
export const ASPA_VIEWBOX = "2 2 204 144";
/** Reducción con el centro macizo, para menos de 48 px de ancho. */
export const ASPA_MICRO =
  "M104 51 L132 35 L134 20 L152 10 L150 25 L190 2 L206 31 L182 45 L200 52 L180 63 L163 56 L133 74 L163 92 L180 85 L200 96 L182 103 L206 117 L190 146 L150 123 L152 138 L134 128 L132 113 L104 97 L76 113 L74 128 L56 138 L58 123 L18 146 L2 117 L26 103 L8 96 L28 85 L45 92 L75 74 L45 56 L28 63 L8 52 L26 45 L2 31 L18 2 L58 25 L56 10 L74 20 L76 35 Z";
/** Maestra, con el hueco de la tuerca: desde 48 px de ancho. */
export const ASPA = `${ASPA_MICRO} M86 74 L95 89 H113 L122 74 L113 59 H95 Z`;
