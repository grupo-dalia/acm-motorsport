import localFont from "next/font/local";

/**
 * Fuentes de la identidad 2027 (OFL), autoalojadas y sin peticiones a terceros.
 *  - Work Sans: titulares (700) y texto (400).
 *  - DM Mono: medidas, referencias, pares de apriete y números de serie.
 */
export const workSans = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/work-sans/files/work-sans-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/work-sans/files/work-sans-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "100 900",
  variable: "--font-work-sans",
  display: "swap",
});

export const dmMono = localFont({
  src: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-dm-mono",
  display: "swap",
  preload: false,
});
