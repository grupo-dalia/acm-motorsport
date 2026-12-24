import type { Metadata } from "next";
import { site } from "@/content/site";
import { absoluteUrl } from "./site";
import type { Product } from "@/domain/catalog";
import { SHIPPING_RULES } from "@/domain/cart";
import { activeCountries } from "@/domain/shipping";
import { activeCampaign, activeShippingPromo, announcement } from "@/content/pricing";
import { ogLocale, type Locale } from "@/i18n/config";

/** Países con zona de envío activa (src/content/shipping.ts). */
const activeShippingCountries = () => activeCountries().map((c) => c.code);

export function pageMetadata({ title, description, path, image, languages, locale }: { title: string; description: string; path: string; image?: string; languages?: Record<string, string>; locale?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path), ...(languages ? { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, absoluteUrl(v)])) } : {}) },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: locale ?? site.locale,
      type: "website",
      images: [{ url: image ?? "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images: [image ? image.replace(/opengraph-image$/, "twitter-image") : "/twitter-image"] },
  };
}

/**
 * Vista previa al compartir la portada o la tienda: durante una campaña con imagen propia, usa esa imagen
 * (y vuelve sola a la normal al terminar). Devuelve solo openGraph/twitter para mezclar con el resto.
 * En otros idiomas solo si la campaña trae `bannerIntl` en ese idioma; la imagen se pide con ?lang=xx.
 */
export function campaignShareMetadata(base: { title: string; description: string; url: string }, locale: Locale = "es"): Pick<Metadata, "openGraph" | "twitter"> | null {
  const c = activeCampaign();
  if (locale !== "es") {
    const banner = c?.ogImage ? c.bannerIntl?.[locale] : undefined;
    if (!c?.ogImage || !banner) return null;
    const img = `${c.ogImage}?lang=${locale}`;
    const title = `${c.label} · ${site.name}`;
    const description = `${banner}. ${base.description}`;
    return {
      openGraph: { title, description, url: base.url, siteName: site.name, locale: ogLocale[locale], type: "website", images: [{ url: img, width: 1200, height: 630, alt: banner }] },
      twitter: { card: "summary_large_image", title, description, images: [img] },
    };
  }
  const xmas = !c && activeShippingPromo() ? announcement() : null;
  const og = c?.ogImage ?? (xmas ? "/og/navidad" : null);
  if (!og) return null;
  const title = c ? `${c.label} · ${site.name}` : `Regalos de Navidad y Reyes · ${site.name}`;
  const description = `${c ? c.banner : xmas}. ${base.description}`;
  const alt = c ? c.banner : xmas ?? "";
  return {
    openGraph: { title, description, url: base.url, siteName: site.name, locale: site.locale, type: "website", images: [{ url: og, width: 1200, height: 630, alt }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

/** Serializa JSON-LD escapando "<" para evitar inyección en <script>. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: site.name,
    sport: "Rally raid",
    url: absoluteUrl("/"),
    description: site.description,
    founder: { "@type": "Person", name: site.founder },
    sameAs: site.social.map((s) => s.href),
  };
}

/** Nombre del sitio que Google muestra en los resultados: marca + persona, para que quien busque a Andrés lo asocie. */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: [site.founder, `${site.founder} · ${site.name}`],
    url: absoluteUrl("/"),
    inLanguage: "es-ES",
    publisher: { "@type": "Person", name: site.founder, sameAs: site.social.map((s) => s.href) },
  };
}

export function personLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.founder,
    jobTitle: "Piloto de rally todoterreno y creador de contenido",
    url: absoluteUrl("/motorsport"),
    sameAs: site.social.map((s) => s.href),
    memberOf: { "@type": "SportsTeam", name: site.name },
  };
}

/** Preguntas frecuentes como FAQPage. */
export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: absoluteUrl(it.href) })),
  };
}

/** Product JSON-LD. Sin valoraciones: no existen reseñas reales todavía. Los productos demo no emiten oferta. */
export function productLd(p: Product, path = `/tienda/${p.slug}`) {
  // Fotos reales (Printful). Google exige "image" en las fichas de comerciante.
  const images = [...new Set(Object.values(p.images ?? {}).flat())].slice(0, 6).map((u) => (u.startsWith("http") ? u : absoluteUrl(u)));
  const base = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: p.variants[0]?.sku,
    brand: { "@type": "Brand", name: site.name },
    url: absoluteUrl(path),
    ...(images.length ? { image: images } : {}),
  };
  // Sin foto real no emitimos oferta: Google rechaza fichas de comerciante sin imagen.
  if (p.demo || p.fulfillment === "affiliate" || !images.length) return base;
  return {
    ...base,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: (p.priceCents / 100).toFixed(2),
      availability: p.variants.some((v) => v.available) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/tienda/${p.slug}`),
      // Envío y devoluciones: Google los enseña en la ficha y en Shopping ("Envío 4,95 €", "Devolución en 14 días").
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: (p.priceCents >= SHIPPING_RULES.freeFromCents ? 0 : SHIPPING_RULES.flatCents / 100).toFixed(2), currency: "EUR" },
        shippingDestination: activeShippingCountries().map((c) => ({ "@type": "DefinedRegion", addressCountry: c })),
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: activeShippingCountries(),
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
      },
    },
  };
}

/** VideoObject para resultados enriquecidos de Google (solo vídeos reales). */
export function videoListLd(videos: { id: string; title: string; description: string; publishedAt: string; thumbnail: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: videos.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VideoObject",
        name: v.title,
        description: v.description || v.title,
        thumbnailUrl: [v.thumbnail],
        uploadDate: v.publishedAt,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        url: `https://www.youtube.com/watch?v=${v.id}`,
      },
    })),
  };
}
