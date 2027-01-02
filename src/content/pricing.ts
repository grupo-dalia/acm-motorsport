import type { CategorySlug } from "@/domain/catalog";

/**
 * Política de precios de la tienda.
 *
 * 1) Precio mínimo por categoría (IVA incluido). Si en Printful pones menos, la web usa este mínimo,
 *    para que ninguna prenda se venda perdiendo dinero. Si pones más, manda tu precio.
 *    Cuentas en la hoja "Tienda ACM: costes, precios y margen".
 * 2) Campañas: rebaja automática en toda la tienda entre dos fechas, con el precio antiguo tachado.
 * 3) Aviso de Navidad: fecha límite para pedir y que llegue a tiempo.
 */

export const priceFloorCents: Partial<Record<CategorySlug, number>> = {
  camisetas: 2495,
  sudaderas: 4495,
  gorras: 2295,
  accesorios: 1995,
  pegatinas: 495,
};

export type Campaign = {
  id: string;
  /** Texto corto de la etiqueta en las fichas. */
  label: string;
  /** Frase de la barra superior. */
  banner: string;
  /** Versión de una línea para móvil (≤ 44 caracteres): la larga ocupa 2-3 líneas y la cabecera tapa el principio de la página. */
  bannerShort?: string;
  percent: number;
  /** Fechas en hora de Madrid, inclusive. */
  from: string;
  to: string;
  /** Primera tarjeta de la tienda en la portada y los artículos (ES): etiqueta y frase. */
  cardPill?: string;
  cardText?: string;
  /** Si coincide con el plazo de Reyes, la barra superior lleva también la cuenta atrás ("quedan N días"). */
  reyesCountdown?: boolean;
  /** Imagen 1200×630 para las vistas previas (WhatsApp, Instagram…) de la portada y la tienda mientras dure. */
  ogImage?: string;
  /** Barra superior en los otros idiomas (sin envío gratis: ese es solo de España). Sin traducción, no sale. */
  bannerIntl?: Partial<Record<"en" | "pt" | "fr" | "it" | "de", string>>;
  /** Lo mismo en una línea para móvil (≤ 44 caracteres). */
  bannerIntlShort?: Partial<Record<"en" | "pt" | "fr" | "it" | "de", string>>;
  /** Cierre de tienda de los artículos (ShopPick) mientras dure, en cada idioma. Sin texto para un idioma, sale el normal. */
  pick?: Partial<Record<"es" | "en" | "pt" | "fr" | "it" | "de", CampaignPick>>;
};

export type CampaignPick = { kicker: string; title: string; text: string };

export const campaigns: Campaign[] = [
  {
    id: "black-friday-2026",
    label: "Black Friday −20 %",
    banner: "Black Friday: −20 % en toda la tienda hasta el lunes 30 de noviembre",
    percent: 20,
    from: "2026-11-20T00:00:00+01:00",
    to: "2026-11-30T23:59:59+01:00",
    ogImage: "/og/black-friday",
    cardPill: "Black Friday",
    cardText: "Hasta el lunes 30 de noviembre.",
  },
  {
    // Último empujón real antes del plazo de Reyes de Printful (16/12). Termina con el plazo: el 17 ya no hay rebaja.
    id: "reyes-2026",
    label: "−10 %",
    banner: "Reyes: −10 % en toda la tienda hasta el miércoles 16, último día para que llegue · envío gratis",
    percent: 10,
    from: "2026-12-14T00:00:00+01:00",
    to: "2026-12-16T23:59:59+01:00",
    cardPill: "Reyes · −10 %",
    cardText: "Hasta el miércoles 16, y llega para Reyes. Envío gratis.",
    reyesCountdown: true,
  },
  {
    // Las dos semanas del año en que más gente busca el Dakar (9-23/1, del prólogo en Portugal a Marrakech).
    // Las guías del Dakar son lo que más lectores trae: durante la carrera, cada lectura acaba en una rebaja.
    id: "dakar-2027",
    label: "−10 %",
    banner: "Dakar 2027 en marcha: −10 % en toda la tienda hasta el sábado 23 de enero, día de la llegada a Marrakech",
    bannerShort: "Dakar: −10 % en todo hasta el 23 de enero",
    percent: 10,
    from: "2027-01-09T00:00:00+01:00",
    to: "2027-01-23T23:59:59+01:00",
    cardPill: "Dakar · −10 %",
    cardText: "Mientras dure el Dakar: del 9 al 23 de enero.",
    // Vista previa al compartir la portada o la tienda; en otros idiomas se pide con ?lang=xx (ver campaignShareMetadata).
    ogImage: "/og/dakar",
    bannerIntl: {
      en: "The Dakar 2027 is on: −10% on the whole shop until Saturday 23 January, finish day in Marrakech",
      pt: "O Dakar 2027 está a decorrer: −10 % em toda a loja até sábado, 23 de janeiro, dia da chegada a Marraquexe",
      fr: "Le Dakar 2027 est lancé : −10 % sur toute la boutique jusqu’au samedi 23 janvier, jour de l’arrivée à Marrakech",
      it: "Il Dakar 2027 è in corso: −10% su tutto il negozio fino a sabato 23 gennaio, giorno dell’arrivo a Marrakech",
      de: "Die Dakar 2027 läuft: −10 % auf den ganzen Shop bis Samstag, 23. Januar, dem Zieltag in Marrakesch",
    },
    bannerIntlShort: {
      en: "Dakar: −10% on everything until 23 Jan",
      pt: "Dakar: −10 % em toda a loja até 23 de jan.",
      fr: "Dakar : −10 % sur tout jusqu’au 23 janvier",
      it: "Dakar: −10% su tutto fino al 23 gennaio",
      de: "Dakar: −10 % auf alles bis 23. Januar",
    },
    // Las guías del Dakar son casi todo lo que leen los que llegan: su cierre de tienda tiene que contar la rebaja.
    pick: {
      es: { kicker: "Dakar 2027 · −10 %", title: "Mientras dure el Dakar, −10 % en toda la tienda", text: "Hasta el sábado 23 de enero, día de la llegada a Marrakech. Diseñadas por nosotros e impresas para cada pedido: cada una empuja el Pajero un poco más cerca del Dakar." },
      en: { kicker: "Dakar 2027 · −10%", title: "While the Dakar is on, −10% on the whole shop", text: "Until Saturday 23 January, finish day in Marrakech. Designed by us and printed for every order: each one pushes our 1989 Pajero a little closer to the Dakar." },
      pt: { kicker: "Dakar 2027 · −10 %", title: "Enquanto dura o Dakar, −10 % em toda a loja", text: "Até sábado, 23 de janeiro, dia da chegada a Marraquexe. Desenhadas por nós e impressas para cada encomenda: cada uma aproxima o nosso Pajero de 1989 do Dakar." },
      fr: { kicker: "Dakar 2027 · −10 %", title: "Pendant le Dakar, −10 % sur toute la boutique", text: "Jusqu’au samedi 23 janvier, jour de l’arrivée à Marrakech. Dessinés par nous et imprimés pour chaque commande : chacun rapproche notre Pajero de 1989 du Dakar." },
      it: { kicker: "Dakar 2027 · −10%", title: "Finché dura la Dakar, −10% su tutto il negozio", text: "Fino a sabato 23 gennaio, giorno dell’arrivo a Marrakech. Disegnate da noi e stampate per ogni ordine: ognuna avvicina il nostro Pajero del 1989 alla Dakar." },
      de: { kicker: "Dakar 2027 · −10 %", title: "Solange die Dakar läuft: −10 % auf den ganzen Shop", text: "Bis Samstag, 23. Januar, dem Zieltag in Marrakesch. Von uns entworfen und für jede Bestellung gedruckt: Jedes Stück bringt unseren Pajero von 1989 näher an die Dakar." },
    },
  },
];

/** Barra de campaña para los idiomas que no son el español (null si no hay campaña o no está traducida). */
export function campaignBannerIntl(locale: string, now = new Date()): string | null {
  const c = activeCampaign(now);
  if (!c || locale === "es") return null;
  return c.bannerIntl?.[locale as keyof NonNullable<Campaign["bannerIntl"]>] ?? null;
}

/** La barra de campaña de los otros idiomas en una línea, para móvil (si no hay corta, la larga). */
export function campaignBannerIntlShort(locale: string, now = new Date()): string | null {
  const long = campaignBannerIntl(locale, now);
  if (!long) return null;
  return activeCampaign(now)?.bannerIntlShort?.[locale as keyof NonNullable<Campaign["bannerIntlShort"]>] ?? long;
}

/** Cierre de tienda de los artículos para la campaña activa, en ese idioma (null si no hay campaña o no está traducida). */
export function campaignPick(locale: string, now = new Date()): CampaignPick | null {
  return activeCampaign(now)?.pick?.[locale as keyof NonNullable<Campaign["pick"]>] ?? null;
}

/**
 * Plazos de Navidad y Reyes (España peninsular y Baleares).
 * Navidad: fecha límite de Printful para ropa producida en Europa con envío a España (printful.com/es/fechas-limite).
 * Reyes: estimación nuestra (Printful no publica fecha para el 6 de enero): 11 días laborables de margen.
 */
export const christmas = {
  from: "2026-12-01T00:00:00+01:00",
  orderBy: "2026-12-06T23:59:59+01:00",
  reyesBy: "2026-12-16T23:59:59+01:00",
  until: "2027-01-06T23:59:59+01:00",
  banner: "Pide antes del domingo 6 de diciembre y lo tienes para Navidad · envío gratis",
  reyesBanner: "Pide antes del 16 de diciembre y llega para Reyes · envío gratis",
  late: "Los pedidos de hoy pueden llegar después de Reyes",
  /** Del 17 de diciembre al 6 de enero: regalo de última hora con tarjeta imprimible (la prenda llega después). */
  lastMinute: "¿Llega tarde para Reyes? Regálalo igual: imprime la tarjeta regalo y la camiseta llega después",
  /** Lo mismo en una línea para móvil. */
  lastMinuteShort: "Reyes tarde: imprime la tarjeta regalo",
  lastMinuteShortEnds: "Tarjeta regalo · envío gratis hasta el 6/1",
};

const DAY = 86_400_000;

/** Días que quedan para pedir y que llegue para Reyes (1 = hoy es el último día; 0 = ya no llega). */
export function reyesDaysLeft(now = new Date()): number {
  const end = new Date(christmas.reyesBy);
  if (now > end) return 0;
  return Math.max(1, Math.ceil((end.getTime() - now.getTime()) / DAY));
}

/** Del día siguiente al plazo de Reyes hasta el 6 de enero: toca vender el regalo de última hora. */
export function isLastMinute(now = new Date()): boolean {
  return now > new Date(christmas.reyesBy) && now <= new Date(christmas.until);
}

/** Página de la tarjeta regalo imprimible (para regalar aunque la prenda llegue después). */
export const giftCardPath = "/tarjeta-regalo";

/** Envío gratis en España por tiempo limitado (sin mínimo). Fechas en hora de Madrid, inclusive. */
export type ShippingPromo = { id: string; label: string; from: string; to: string };
export const shippingPromos: ShippingPromo[] = [
  { id: "navidad-2026", label: "Envío gratis hasta Reyes", from: "2026-12-04T00:00:00+01:00", to: "2027-01-06T23:59:59+01:00" },
];

export function activeShippingPromo(now = new Date()): ShippingPromo | null {
  return shippingPromos.find((p) => now >= new Date(p.from) && now <= new Date(p.to)) ?? null;
}

export function activeCampaign(now = new Date()): Campaign | null {
  return campaigns.find((c) => now >= new Date(c.from) && now <= new Date(c.to)) ?? null;
}

/**
 * Segundos que puede guardarse una página sin enseñar un precio o un plazo caducado: `maxSeconds`, o menos si
 * antes empieza o termina una campaña, el envío gratis o uno de los plazos de Reyes. Así las páginas se regeneran
 * pocas veces al día (Vercel cobra CPU por cada una) y, aun así, cambian solas al llegar la fecha.
 */
export function secondsUntilPricingChange(maxSeconds: number, now = new Date()): number {
  const starts = [...campaigns, ...shippingPromos].map((x) => Date.parse(x.from));
  // Los finales son inclusivos hasta el segundo 59: el cambio llega un segundo después.
  const ends = [...[...campaigns, ...shippingPromos].map((x) => x.to), christmas.orderBy, christmas.reyesBy, christmas.until].map((d) => Date.parse(d) + 1000);
  const next = [...starts, Date.parse(christmas.from), ...ends].filter((t) => t > now.getTime()).map((t) => Math.ceil((t - now.getTime()) / 1000));
  return Math.max(1, Math.min(maxSeconds, ...next));
}

/** Mensaje de la barra superior según la fecha: campaña > plazo de Navidad > plazo de Reyes > aviso tardío. */
export function announcement(now = new Date()): string | null {
  const c = activeCampaign(now);
  if (c?.reyesCountdown && now > new Date(christmas.orderBy) && now <= new Date(christmas.reyesBy)) {
    const d = reyesDaysLeft(now);
    if (d === 1) return `Último día para Reyes: −${c.percent} % en toda la tienda y llega a tiempo si pides antes de medianoche · envío gratis`;
    return `Reyes: −${c.percent} % en toda la tienda · quedan ${d} días para pedir y que llegue (hasta el 16 de diciembre) · envío gratis`;
  }
  if (c) return c.banner;
  if (now < new Date(christmas.from) || now > new Date(christmas.until)) return null;
  if (now <= new Date(christmas.orderBy)) return christmas.banner;
  if (now <= new Date(christmas.reyesBy)) {
    const d = reyesDaysLeft(now);
    if (d === 1) return "Último día para que llegue para Reyes: pide antes de medianoche · envío gratis";
    if (d <= 5) return `Quedan ${d} días para pedir y que llegue para Reyes (hasta el 16 de diciembre) · envío gratis`;
    return christmas.reyesBanner;
  }
  // Del 1 al 6 de enero el envío gratis se acaba de verdad el día 6: se dice, porque es el último motivo para no esperar.
  const promo = activeShippingPromo(now);
  if (!promo) return christmas.lastMinute;
  const endsSoon = new Date(promo.to).getTime() - now.getTime() <= 6 * DAY;
  return endsSoon ? `${christmas.lastMinute} · envío gratis solo hasta el 6 de enero` : `${christmas.lastMinute} · envío gratis`;
}

/**
 * La barra superior en una línea, para móvil. La cabecera es fija y las páginas dejan sitio para una barra de una
 * línea: con 2-3 líneas tapa las migas y el principio de fichas, carrito y noticias. Sin versión corta, la larga.
 */
export function announcementShort(now = new Date()): string | null {
  const long = announcement(now);
  if (!long) return null;
  const c = activeCampaign(now);
  if (c) return c.reyesCountdown && long !== c.banner ? long : c.bannerShort ?? long;
  if (isLastMinute(now)) {
    const promo = activeShippingPromo(now);
    const endsSoon = promo && new Date(promo.to).getTime() - now.getTime() <= 6 * DAY;
    return endsSoon ? christmas.lastMinuteShortEnds : christmas.lastMinuteShort;
  }
  return long;
}

/** Adónde lleva la barra superior: en el tramo de última hora, a la tarjeta regalo. */
export function announcementHref(now = new Date()): string {
  return isLastMinute(now) && !activeCampaign(now) ? giftCardPath : "/tienda";
}

/** Redondea al precio psicológico .95 más cercano por debajo (19,96 → 19,95). */
const to95 = (cents: number) => Math.max(95, Math.floor((cents + 5) / 100) * 100 - 5);

/** Precio final de una variante: aplica el mínimo y, si hay campaña, la rebaja. */
export function applyPricing(category: CategorySlug, retailCents: number, now = new Date()): { priceCents: number; compareAtCents: number | null } {
  if (retailCents <= 0) return { priceCents: 0, compareAtCents: null }; // sin precio en Printful: no se vende
  const base = Math.max(retailCents, priceFloorCents[category] ?? 0);
  const c = activeCampaign(now);
  if (!c || base <= 0) return { priceCents: base, compareAtCents: null };
  const sale = to95(Math.round(base * (1 - c.percent / 100)));
  return sale < base ? { priceCents: sale, compareAtCents: base } : { priceCents: base, compareAtCents: null };
}
