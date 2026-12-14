import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { activeCampaign, christmas, giftCardPath, isLastMinute, reyesDaysLeft } from "@/content/pricing";
import { promoShirts } from "@/content/promo";
import { catalog } from "@/integrations/commerce";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import s from "./promo-banner.module.css";

const barlow = localFont({
  src: [
    { path: "../../fonts/barlow-condensed-latin-800-italic.woff2", weight: "800", style: "italic" },
    { path: "../../fonts/barlow-condensed-latin-900-italic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-barlow-c",
  display: "swap",
});

/** Primera tarjeta: cambia sola según la fecha (campaña → Navidad → Reyes → última hora → colección). */
function lead(now = new Date()): { pill: string; title: string; text: string; btn: string; href?: string } {
  const c = activeCampaign(now);
  if (c) return { pill: c.cardPill ?? c.label, title: `−${c.percent} % en todo`, text: c.cardText ?? "", btn: "Comprar ahora" };
  if (now >= new Date(christmas.from) && now <= new Date(christmas.orderBy)) return { pill: "Navidad", title: "Regala rally", text: "Pide antes del 6 de diciembre y llega para Navidad. Envío gratis.", btn: "Ver regalos", href: "/navidad" };
  if (now > new Date(christmas.orderBy) && now <= new Date(christmas.reyesBy)) {
    const d = reyesDaysLeft(now);
    const pill = d === 1 ? "Reyes · último día" : d <= 5 ? `Reyes · quedan ${d} días` : "Reyes";
    return { pill, title: "Regala rally", text: "Pide antes del 16 de diciembre y llega para Reyes. Envío gratis.", btn: "Ver regalos", href: "/navidad" };
  }
  if (isLastMinute(now)) return { pill: "Última hora", title: "Regala igual", text: "Imprime la tarjeta regalo para el día 6 y la camiseta llega después. Envío gratis.", btn: "Hacer la tarjeta", href: giftCardPath };
  return { pill: "Tienda ACM", title: "Hecha para correr", text: "Diseñada por el equipo, impresa bajo pedido.", btn: "Ver la tienda" };
}

/** Tarjetas de la tienda (foto, etiqueta, título y botón). En el móvil se deslizan de lado. */
export async function PromoBanner({ className, heading = true }: { className?: string; heading?: boolean; variant?: "full" | "slim" }) {
  const products = await catalog.listProducts();
  const l = lead();
  return (
    <div className={cn(s.wrap, barlow.variable, className)}>
      {heading && (
        <div className={s.head}>
          <div>
            <p className={s.eyebrow}>Tienda ACM Motorsport</p>
            <p className={s.h}>Nueva colección</p>
          </div>
          <Link href="/tienda" className={s.all}>Ver todo</Link>
        </div>
      )}
      <div className={s.row}>
        <Link href={l.href ?? "/tienda"} className={s.card}>
          {/* eslint-disable-next-line @next/next/no-img-element -- foto propia ya optimizada */}
          <img src="/promo/card-rally.webp" alt="" className={s.photo} loading="lazy" />
          <span className={cn(s.pill, s.red)}>{l.pill}</span>
          <span className={s.title}>{l.title}</span>
          <span className={s.text}>{l.text}</span>
          <span className={s.btn}>{l.btn}</span>
        </Link>
        {promoShirts.map((shirt) => {
          const p = products.find((x) => x.slug === shirt.slug);
          if (shirt.photo) {
            const src = p?.images ? Object.values(p.images)[0]?.[0] : undefined;
            if (!p || !src) return null;
            return (
              <Link key={shirt.slug} href={`/tienda/${shirt.slug}`} className={cn(s.card, s.light)}>
                <span className={s.shot} aria-hidden>
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 84vw" className={s.shotImg} />
                </span>
                <span className={cn(s.pill, s.red)}>{shirt.pill ?? "Nuevo"}</span>
                <span className={s.title}>{shirt.name}</span>
                <span className={s.price}>
                  {p.compareAtCents ? <s>{formatPrice(p.compareAtCents)}</s> : null}
                  <b>{formatPrice(p.priceCents)}</b>
                </span>
                <span className={s.btn}>Ver camiseta</span>
              </Link>
            );
          }
          return (
            <Link key={shirt.slug} href={`/tienda/${shirt.slug}`} className={s.card}>
              <span className={s.stripes} aria-hidden />
              <span className={cn(s.shirts, shirt.images.length > 1 && s.cycle)} aria-hidden>
                {shirt.images.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element -- recortes webp ligeros
                  <img key={src} src={src} alt="" loading="lazy" style={shirt.images.length > 1 ? { animationDelay: `${i * 2 - 1}s` } : undefined} />
                ))}
              </span>
              <span className={s.pill}>{shirt.pill ?? (shirt.images.length > 1 ? `Nuevo · ${shirt.images.length} colores` : "Nuevo")}</span>
              <span className={s.title}>{shirt.name}</span>
              {p && (
                <span className={s.price}>
                  {p.compareAtCents ? <s>{formatPrice(p.compareAtCents)}</s> : null}
                  <b>{formatPrice(p.priceCents)}</b>
                </span>
              )}
              <span className={s.btn}>Ver camiseta</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
