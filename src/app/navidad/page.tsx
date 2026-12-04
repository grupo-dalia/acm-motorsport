import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { christmas, activeShippingPromo } from "@/content/pricing";
import { CLUB_COUPON } from "@/domain/cart";
import { JsonLd, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import type { Product } from "@/domain/catalog";

/** Landing de Navidad y Reyes. Se regenera cada hora para que los plazos cambien solos. */
export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Regalos de Navidad y Reyes para quien huele a gasolina",
  description: "Camisetas y sudaderas de rally, 4x4 y Dakar para regalar. Envío gratis hasta Reyes. Para Navidad pide antes del 6 de diciembre; para Reyes, antes del 16.",
  path: "/navidad",
  image: "/og/navidad",
});

/** Grupos de regalo. Si una camiseta desaparece de Printful, simplemente no sale. */
const groups: { id: string; title: string; lead: string; slugs: string[] }[] = [
  {
    id: "4x4",
    title: "Para el que tiene un 4x4 y lo saca en cada comida",
    lead: "El que se sabe de memoria el par de apriete de su culata y te enseña fotos de barro como quien enseña las del bautizo.",
    slugs: ["camiseta-mas-barro-menos-asfalto", "camiseta-mas-gas-menos-drama", "camiseta-overland-division-4x4", "camiseta-save-the-manuals", "camiseta-club-del-cambio-manual", "camiseta-beyond-the-road-4x4", "camiseta-vadeo-sin-miedo-4x4", "camiseta-ficha-tecnica-4x4"],
  },
  {
    id: "dakar",
    title: "Para el que madruga en enero para ver el Dakar",
    lead: "El Dakar 2027 sale el 9 de enero. Que lo vea con la camiseta puesta.",
    slugs: ["f-alonso-world-champions", "camiseta-dune-king-4x4", "camiseta-sin-miedo-a-la-arena-4x4", "camiseta-dunas-retro-4x4", "camiseta-send-it-4x4", "camiseta-rising-sun-4x4"],
  },
  {
    id: "racing",
    title: "Para el que vive con el volante en las manos",
    lead: "Circuito, simulador o la rotonda de su pueblo: aquí da igual.",
    slugs: ["camiseta-sin-plomo-98", "camiseta-suprimo", "camiseta-gasolina-en-las-venas", "camiseta-eat-sleep-race-repeat", "camiseta-racing-culture-acm", "camiseta-no-es-ruido-es-musica", "camiseta-built-not-bought", "camiseta-la-calle-es-mi-circuito"],
  },
  {
    id: "sudaderas",
    title: "Para que no pase frío en el paddock",
    lead: "Sudaderas gruesas para las mañanas de enero en un tramo de tierra.",
    slugs: ["sudadera-overland-division-4x4", "sudadera-club-del-cambio-manual", "sudadera-rey-del-barro-4x4", "sudadera-gasolina-en-las-venas", "sudadera-racing-culture-acm"],
  },
];

const fmt = (iso: string) => new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Madrid" }).format(new Date(iso));

const faqs = [
  { q: "¿Llega a tiempo?", a: `Para Navidad, pide antes del ${fmt(christmas.orderBy)} (es la fecha que da nuestro taller de impresión para España). Para Reyes, antes del ${fmt(christmas.reyesBy)}. Cada prenda se imprime cuando haces el pedido, por eso tarda unos días más que un paquete de almacén.` },
  { q: "¿Y si no le vale la talla?", a: "Mira la guía de tallas de cada camiseta antes de pedir. Si aun así no le queda bien, escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de tu cuenta." },
  { q: "¿Se la puedo mandar directamente a su casa?", a: "Sí. Pon su dirección en el pedido y le llega directamente a él; la confirmación del pedido te llega a ti." },
  { q: "¿Cuánto cuesta el envío?", a: "Nada hasta el 6 de enero: envío gratis a España peninsular y Baleares, sin pedido mínimo." },
  { q: "¿Hay descuento?", a: `Si te apuntas al Club ACM te llega un 10 % de bienvenida (${CLUB_COUPON}) para tu primer pedido, y se suma al envío gratis.` },
];

export default async function NavidadPage() {
  const crumbs = [{ label: "Regalos de Navidad", href: "/navidad" }];
  const products = await catalog.listProducts().catch(() => [] as Product[]);
  const bySlug = new Map(products.filter((p) => p.fulfillment !== "affiliate").map((p) => [p.slug, p]));
  const now = new Date();
  const xmasOpen = now <= new Date(christmas.orderBy);
  const reyesOpen = now <= new Date(christmas.reyesBy);
  const freeShipping = activeShippingPromo(now);

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(faqs)} />
      <PageHero
        title="Regala gasolina."
        lead="Camisetas y sudaderas del equipo para quien tiene un 4x4, sigue el Dakar o no se pierde una carrera. Diseñadas por nosotros e impresas para cada pedido."
        crumbs={crumbs}
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="#regalos">Ver los regalos</ButtonLink>
          {freeShipping && <span className="t-small uppercase tracking-[0.14em] text-racing-bright">Envío gratis hasta Reyes</span>}
        </div>
      </PageHero>

      <section className="bg-midnight pb-16" aria-label="Plazos de entrega">
        <Container>
          <ol className="grid gap-4 md:grid-cols-3">
            <li className={`rounded-[8px] border p-6 ${xmasOpen ? "border-racing bg-racing/10" : "border-line opacity-60"}`}>
              <p className="t-small uppercase tracking-[0.14em] opacity-70">Para Navidad</p>
              <p className="t-title mt-2">{xmasOpen ? `Pide antes del ${fmt(christmas.orderBy)}` : "Ya no llega para Navidad"}</p>
            </li>
            <li className={`rounded-[8px] border p-6 ${reyesOpen ? (xmasOpen ? "border-line" : "border-racing bg-racing/10") : "border-line opacity-60"}`}>
              <p className="t-small uppercase tracking-[0.14em] opacity-70">Para Reyes</p>
              <p className="t-title mt-2">{reyesOpen ? `Pide antes del ${fmt(christmas.reyesBy)}` : "Ya no llega para Reyes"}</p>
            </li>
            <li className="rounded-[8px] border border-line p-6">
              <p className="t-small uppercase tracking-[0.14em] opacity-70">Envío</p>
              <p className="t-title mt-2">{freeShipping ? "Gratis hasta el 6 de enero, sin mínimo" : "Gratis desde 60 €"}</p>
            </li>
          </ol>
          <p className="t-small mt-4 opacity-60">España peninsular y Baleares. Fecha de Navidad según nuestro taller de impresión; la de Reyes es nuestra estimación con margen.</p>
        </Container>
      </section>

      <div id="regalos" className="on-paper">
        {groups.map((g) => {
          const items = g.slugs.map((s) => bySlug.get(s)).filter(Boolean) as Product[];
          if (!items.length) return null;
          return (
            <section key={g.id} className="border-b border-line-dark py-16 lg:py-24" aria-labelledby={`g-${g.id}`}>
              <Container>
                <h2 id={`g-${g.id}`} className="t-display max-w-[22ch]">{g.title}</h2>
                <p className="mt-3 max-w-[60ch] text-lg text-slate">{g.lead}</p>
                <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                  {items.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              </Container>
            </section>
          );
        })}

        <section className="py-16 lg:py-24" aria-labelledby="faq">
          <Container>
            <h2 id="faq" className="t-display">Preguntas de regalo</h2>
            <dl className="mt-10 grid max-w-[80ch] gap-8">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="t-sub">{f.q}</dt>
                  <dd className="mt-2 text-lg text-slate">{f.a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <ButtonLink href="/tienda">Ver toda la tienda</ButtonLink>
              <Link href="/newsletter" className="link-u">Apuntarme al Club ACM (10 % de bienvenida)</Link>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
