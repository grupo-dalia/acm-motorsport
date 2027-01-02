import { announcement, announcementHref, announcementShort } from "@/content/pricing";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { dmMono, workSans } from "./fonts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/providers";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { MetaPixel } from "@/components/consent/meta-pixel";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { catalog } from "@/integrations/commerce";
import { cartCatalog } from "@/domain/catalog";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Verificación del dominio en Meta (portfolio ACM Motorsport → Dominios).
  verification: { other: { "facebook-domain-verification": "jwn0emhgyfqinyqswmtie3les3neym" } },
  title: { default: `${site.founder} · ${site.name}: rally, 4x4 y camino al Dakar`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.founder,
  openGraph: { type: "website", locale: site.locale, siteName: `${site.name} · ${site.founder}` },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#102745",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const products = cartCatalog(await catalog.listProducts());
  return (
    <html lang="es" className={`${workSans.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Antes de pintar: si ya hay decisión de cookies, el banner (que viene en el HTML) no se muestra. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("acm.consent.v1"))document.documentElement.dataset.consent="1"}catch(e){}try{var m=location.pathname.split("/")[1];if(["en","pt","fr","it","de"].indexOf(m)>=0)document.documentElement.lang=m}catch(e){}` }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
          Saltar al contenido
        </a>
        <JsonLd data={organizationLd()} />
        <JsonLd data={websiteLd()} />
        <Providers catalog={products}>
          <Header announcement={announcement()} announcementShort={announcementShort()} announcementHref={announcementHref()} />
          <main id="contenido">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
        <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID || undefined} />
        {/* Meta Pixel: sin ID no se pinta nada; con ID, solo carga tras aceptar cookies de marketing. */}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() && (
          <Suspense fallback={null}>
            <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID.trim()} />
          </Suspense>
        )}
        {/* Medición agregada y sin cookies (Vercel). No identifica a nadie ni guarda nada en el navegador. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
