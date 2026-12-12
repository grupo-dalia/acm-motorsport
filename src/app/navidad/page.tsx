import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { christmas, activeShippingPromo, giftCardPath, isLastMinute, reyesDaysLeft } from "@/content/pricing";
import { Snow } from "@/components/navidad/snow";
import { AdventCalendar, type Door } from "@/components/navidad/advent";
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
  { q: "¿Y si ya no llega para Reyes?", a: "Regálalo igual. Haz el pedido, imprime nuestra tarjeta regalo (pones su nombre, el tuyo y una frase) y déjala con los regalos el día 6. La camiseta se imprime para esa persona y le llega unos días después." },
  { q: "¿Y si no le vale la talla?", a: "Mira la guía de tallas de cada camiseta antes de pedir. Si aun así no le queda bien, escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de tu cuenta." },
  { q: "¿Se la puedo mandar directamente a su casa?", a: "Sí. Pon su dirección en el pedido y le llega directamente a él; la confirmación del pedido te llega a ti." },
  { q: "¿Cuánto cuesta el envío?", a: "Nada hasta el 6 de enero: envío gratis a España peninsular y Baleares, sin pedido mínimo." },
  { q: "¿Hay descuento?", a: "El envío es gratis hasta Reyes. Y si te apuntas al Club ACM, te mandamos al correo un regalo de bienvenida para tu primer pedido." },
];

/** Las 24 casillas: ideas de regalo, curiosidades del motor y pequeños regalos de la web. */
function buildDoors(bySlug: Map<string, Product>): Door[] {
  const shirt = (slug: string, text: string) => {
    const p = bySlug.get(slug);
    if (!p) return null;
    const image = p.images ? Object.values(p.images)[0]?.[0] : undefined;
    return { kind: "producto" as const, title: p.name, text, href: `/tienda/${p.slug}`, cta: "Ver camiseta", image };
  };
  const fact = (title: string, text: string, href?: string, cta?: string) => ({ kind: "curiosidad" as const, title, text, href, cta });
  const gift = (title: string, text: string, href: string, cta: string) => ({ kind: "regalo" as const, title, text, href, cta });
  const list = [
    gift("Envío gratis hasta Reyes", "Sin pedido mínimo, a España peninsular y Baleares. Hasta el 6 de enero.", "#regalos", "Ver regalos"),
    shirt("camiseta-mas-barro-menos-asfalto", "Para el que prefiere una pista embarrada a cualquier autovía."),
    fact("Montero, no Pajero", "En España el Pajero se vendió como Montero porque el nombre original… digamos que no sonaba muy bien aquí.", "/guias/manual-pajero-iii", "Manual del Pajero"),
    shirt("camiseta-mas-gas-menos-drama", "La que más se vende en la web. Por algo será."),
    fact("Todo empezó perdiéndose", "Thierry Sabine se perdió en el desierto de Libia en 1977. Volvió con la idea del París-Dakar, que salió a finales de 1978.", "/noticias/que-es-el-dakar-cuando-empieza-2027", "Qué es el Dakar"),
    shirt("f-alonso-world-champions", "Blue Era. Para el que se sabe de memoria cierta época azul."),
    gift("Un manual de taller gratis", "Pares de apriete, distribución y bomba inyectora del Pajero III, paso a paso y sin pagar nada.", "/guias/manual-pajero-iii", "Abrir el manual"),
    shirt("camiseta-dune-king-4x4", "Para el rey de las dunas, aunque sus dunas sean las de la playa de Matalascañas."),
    fact("El Dakar vuelve a África", "El Dakar 2027 sale del Algarve el 9 de enero y acaba en Marrakech el 23. Vuelve a África por primera vez desde 2007.", "/noticias/dakar-2027-portugal-marruecos", "Ver el recorrido"),
    shirt("camiseta-save-the-manuals", "Para el que sigue cambiando de marcha con la mano izquierda y no piensa parar."),
    shirt("sudadera-overland-division-4x4", "Sudadera gorda para las mañanas de enero en el monte."),
    fact("Internet en mitad de la nada", "Llevamos un Starlink Mini en el techo del Pajero: más de 200 Mbps circulando por una secundaria.", "/noticias/starlink-mini-en-movimiento-prueba-real", "Ver la prueba"),
    shirt("camiseta-sin-plomo-98", "Sin Plomo 98, en ocho colores. Para el que distingue el olor de la gasolina buena."),
    shirt("camiseta-overland-division-4x4", "Para el que tiene la ruta del próximo puente ya en el GPS."),
    gift("Dónde ver el Dakar 2027", "Canales, horarios y cómo seguirlo desde España, para que no se pierda ni una etapa.", "/noticias/ver-el-dakar-2027-en-directo-desde-espana", "Leer la guía"),
    shirt("camiseta-club-del-cambio-manual", "Club del Cambio Manual: se entra pisando el embrague."),
    shirt("camiseta-gasolina-en-las-venas", "Análisis de sangre: 98 octanos."),
    fact("Un coche de 1989 camino del Dakar", "Nuestro Pajero es de 1989 y compite en rally todoterreno. El objetivo es llegar al Dakar, y cada camiseta empuja un poco.", "/objetivo-dakar", "El camino al Dakar"),
    shirt("camiseta-beyond-the-road-4x4", "Para el que cree que donde acaba el asfalto empieza lo bueno."),
    shirt("sudadera-rey-del-barro-4x4", "Rey del Barro. Con capucha, por si llueve en el tramo."),
    gift("Apúntate al Club ACM", "Te mandamos al correo un regalo de bienvenida para tu primer pedido, y avisos de camisetas nuevas.", "/newsletter", "Apuntarme"),
    shirt("camiseta-sin-miedo-a-la-arena-4x4", "Para el que baja presión a las ruedas sin que se lo diga nadie."),
    shirt("camiseta-eat-sleep-race-repeat", "Comer, dormir, correr. Repetir hasta que se acabe la temporada."),
    gift("Feliz Nochebuena", "Gracias por pasarte por aquí este diciembre. Nos vemos en el Dakar (viéndolo por la tele, de momento).", "/tienda", "Ver la tienda"),
  ];
  const fallback = { kind: "regalo" as const, title: "Una camiseta para regalar", text: "Tenemos camisetas para cada tipo de flipado del motor.", href: "#regalos", cta: "Ver regalos" };
  return list.map((d, i) => ({ day: i + 1, ...(d ?? fallback) }));
}

export default async function NavidadPage() {
  const crumbs = [{ label: "Regalos de Navidad", href: "/navidad" }];
  const products = await catalog.listProducts().catch(() => [] as Product[]);
  const bySlug = new Map(products.filter((p) => p.fulfillment !== "affiliate").map((p) => [p.slug, p]));
  const now = new Date();
  const xmasOpen = now <= new Date(christmas.orderBy);
  const reyesOpen = now <= new Date(christmas.reyesBy);
  const daysLeft = reyesDaysLeft(now);
  const late = isLastMinute(now);
  const freeShipping = activeShippingPromo(now);
  const doors = buildDoors(bySlug);

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(faqs)} />
      <div className="relative overflow-hidden bg-midnight">
      <Snow className="z-10" />
      <PageHero
        title="Regala gasolina."
        lead="Camisetas y sudaderas del equipo para quien tiene un 4x4, sigue el Dakar o no se pierde una carrera. Diseñadas por nosotros e impresas para cada pedido."
        crumbs={crumbs}
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="#regalos">Ver los regalos</ButtonLink>
          {late && <ButtonLink href={giftCardPath} variant="text">Tarjeta regalo imprimible</ButtonLink>}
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
              {reyesOpen && daysLeft <= 5 && <p className="mt-2 font-semibold text-racing-bright">{daysLeft === 1 ? "Hoy es el último día" : `Quedan ${daysLeft} días`}</p>}
              {late && <p className="mt-2 opacity-80">Pero puedes regalarlo igual: <Link href={giftCardPath} className="link-u font-semibold">imprime la tarjeta regalo</Link> y la camiseta llega después.</p>}
            </li>
            <li className="rounded-[8px] border border-line p-6">
              <p className="t-small uppercase tracking-[0.14em] opacity-70">Envío</p>
              <p className="t-title mt-2">{freeShipping ? "Gratis hasta el 6 de enero, sin mínimo" : "Gratis desde 60 €"}</p>
            </li>
          </ol>
          <p className="t-small mt-4 opacity-60">España peninsular y Baleares. Fecha de Navidad según nuestro taller de impresión; la de Reyes es nuestra estimación con margen.</p>
        </Container>
      </section>

      <section className="relative bg-midnight pb-20" aria-labelledby="adviento">
        <Container>
          <div className="flex gap-2" aria-hidden>
            <span className="h-2 w-12 -skew-x-[30deg] bg-racing" />
            <span className="h-2 w-24 -skew-x-[30deg] bg-[#f7c600]" />
            <span className="h-2 w-12 -skew-x-[30deg] bg-racing" />
          </div>
          <h2 id="adviento" className="t-display mt-6">Calendario de Adviento ACM</h2>
          <p className="mt-3 max-w-[60ch] text-lg opacity-75">Una casilla por día hasta Nochebuena. Abre la de hoy: unas veces es una idea de regalo, otras una curiosidad del motor y otras un regalo de verdad.</p>
          <div className="mt-10 max-w-[760px]">
            <AdventCalendar doors={doors} />
          </div>
        </Container>
      </section>
      </div>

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
              <Link href="/newsletter" className="link-u">Apuntarme al Club ACM</Link>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
