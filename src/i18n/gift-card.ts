import type { Locale } from "./config";

/** Textos de la tarjeta regalo imprimible (/tarjeta-regalo, /en/gift-card…). */
export type GiftCardDict = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  lead: string;
  crumb: string;
  to: string;
  from: string;
  gift: string;
  giftPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  toPlaceholder: string;
  fromPlaceholder: string;
  print: string;
  printHint: string;
  chooseGift: string;
  kicker: string;
  line1: string;
  line2: string;
  defaultGift: string;
  onTheWay: (gift: string) => string;
  toLabel: string;
  fromLabel: string;
  howTitle: string;
  how: string[];
};

const es: GiftCardDict = {
  title: "Tarjeta regalo para imprimir",
  seoTitle: "Tarjeta regalo para imprimir: regalo de última hora del motor",
  seoDescription: "¿El regalo llega tarde? Haz el pedido en la tienda ACM, rellena esta tarjeta con su nombre y una frase, imprímela y déjala con los regalos.",
  lead: "¿El regalo llega después de Reyes? Haz el pedido, rellena la tarjeta, imprímela y déjala con los regalos el día 6. La camiseta llega unos días después.",
  crumb: "Tarjeta regalo",
  to: "Para",
  from: "De",
  gift: "Qué le regalas (opcional)",
  giftPlaceholder: "Una camiseta Sin Plomo 98",
  message: "Tu frase (opcional)",
  messagePlaceholder: "Para que vayas al Dakar con estilo, aunque sea desde el sofá",
  toPlaceholder: "Su nombre",
  fromPlaceholder: "Tu nombre",
  print: "Imprimir la tarjeta",
  printHint: "Sale en una hoja A4. Recórtala por el borde o dóblala por la mitad.",
  chooseGift: "Elegir el regalo en la tienda",
  kicker: "Regalo en camino",
  line1: "Tienes un regalo",
  line2: "en ruta",
  defaultGift: "Ropa del equipo ACM Motorsport",
  onTheWay: (g) => `${g}. Se imprime solo para ti y llega en unos días.`,
  toLabel: "Para",
  fromLabel: "De",
  howTitle: "Cómo funciona",
  how: ["Elige la camiseta o la sudadera en la tienda y haz el pedido (con su dirección o la tuya).", "Rellena aquí la tarjeta con su nombre, el tuyo y, si quieres, una frase.", "Imprímela y déjala con los regalos. La prenda llega unos días después."],
};

const en: GiftCardDict = {
  title: "Printable gift card",
  seoTitle: "Printable gift card: a last-minute gift for car lovers",
  seoDescription: "Gift arriving late? Order from the ACM shop, fill in this card with their name and a message, print it and put it with the presents.",
  lead: "Will the gift arrive after the big day? Place the order, fill in the card, print it and leave it with the presents. The T-shirt follows a few days later.",
  crumb: "Gift card",
  to: "To",
  from: "From",
  gift: "What you're giving (optional)",
  giftPlaceholder: "A Sin Plomo 98 T-shirt",
  message: "Your message (optional)",
  messagePlaceholder: "So you can watch the Dakar in style, even from the sofa",
  toPlaceholder: "Their name",
  fromPlaceholder: "Your name",
  print: "Print the card",
  printHint: "It prints on one A4 sheet. Cut along the edge or fold it in half.",
  chooseGift: "Choose the gift in the shop",
  kicker: "Gift on the way",
  line1: "You've got a gift",
  line2: "en route",
  defaultGift: "ACM Motorsport team gear",
  onTheWay: (g) => `${g}. It's being printed just for you and arrives in a few days.`,
  toLabel: "To",
  fromLabel: "From",
  howTitle: "How it works",
  how: ["Pick the T-shirt or hoodie in the shop and place the order (to their address or yours).", "Fill in the card here with their name, yours and, if you like, a message.", "Print it and put it with the presents. The garment arrives a few days later."],
};

const pt: GiftCardDict = {
  title: "Cartão de oferta para imprimir",
  seoTitle: "Cartão de oferta para imprimir: prenda de última hora",
  seoDescription: "A prenda chega tarde? Faz a encomenda na loja ACM, preenche este cartão com o nome e uma frase, imprime-o e junta-o às prendas.",
  lead: "A prenda chega depois do dia? Faz a encomenda, preenche o cartão, imprime-o e deixa-o junto às prendas. A t-shirt chega uns dias depois.",
  crumb: "Cartão de oferta",
  to: "Para",
  from: "De",
  gift: "O que ofereces (opcional)",
  giftPlaceholder: "Uma t-shirt Sin Plomo 98",
  message: "A tua frase (opcional)",
  messagePlaceholder: "Para veres o Dakar com estilo, nem que seja do sofá",
  toPlaceholder: "O nome dele ou dela",
  fromPlaceholder: "O teu nome",
  print: "Imprimir o cartão",
  printHint: "Sai numa folha A4. Recorta pela margem ou dobra ao meio.",
  chooseGift: "Escolher a prenda na loja",
  kicker: "Prenda a caminho",
  line1: "Tens uma prenda",
  line2: "na estrada",
  defaultGift: "Roupa da equipa ACM Motorsport",
  onTheWay: (g) => `${g}. Está a ser impressa só para ti e chega dentro de dias.`,
  toLabel: "Para",
  fromLabel: "De",
  howTitle: "Como funciona",
  how: ["Escolhe a t-shirt ou a sweat na loja e faz a encomenda (para a morada dele ou a tua).", "Preenche aqui o cartão com o nome, o teu e, se quiseres, uma frase.", "Imprime-o e junta-o às prendas. A peça chega uns dias depois."],
};

const fr: GiftCardDict = {
  title: "Carte cadeau à imprimer",
  seoTitle: "Carte cadeau à imprimer : un cadeau de dernière minute",
  seoDescription: "Le cadeau arrive en retard ? Commandez sur la boutique ACM, remplissez cette carte avec son prénom et un mot, imprimez-la et glissez-la sous le sapin.",
  lead: "Le cadeau arrivera après le jour J ? Passez commande, remplissez la carte, imprimez-la et glissez-la avec les cadeaux. Le t-shirt suit quelques jours plus tard.",
  crumb: "Carte cadeau",
  to: "Pour",
  from: "De la part de",
  gift: "Ce que vous offrez (facultatif)",
  giftPlaceholder: "Un t-shirt Sin Plomo 98",
  message: "Votre mot (facultatif)",
  messagePlaceholder: "Pour suivre le Dakar avec style, même depuis le canapé",
  toPlaceholder: "Son prénom",
  fromPlaceholder: "Votre prénom",
  print: "Imprimer la carte",
  printHint: "Elle s'imprime sur une feuille A4. Découpez le long du bord ou pliez-la en deux.",
  chooseGift: "Choisir le cadeau dans la boutique",
  kicker: "Cadeau en route",
  line1: "Un cadeau",
  line2: "est en route",
  defaultGift: "Vêtements de l'équipe ACM Motorsport",
  onTheWay: (g) => `${g}. Imprimé rien que pour vous, il arrive dans quelques jours.`,
  toLabel: "Pour",
  fromLabel: "De la part de",
  howTitle: "Comment ça marche",
  how: ["Choisissez le t-shirt ou le sweat dans la boutique et passez commande (à son adresse ou à la vôtre).", "Remplissez ici la carte avec son prénom, le vôtre et, si vous voulez, un petit mot.", "Imprimez-la et glissez-la avec les cadeaux. Le vêtement arrive quelques jours plus tard."],
};

const it: GiftCardDict = {
  title: "Biglietto regalo da stampare",
  seoTitle: "Biglietto regalo da stampare: regalo dell'ultimo minuto",
  seoDescription: "Il regalo arriva in ritardo? Ordina nel negozio ACM, compila questo biglietto con il suo nome e una frase, stampalo e mettilo insieme ai regali.",
  lead: "Il regalo arriva dopo il giorno giusto? Fai l'ordine, compila il biglietto, stampalo e lascialo con i regali. La maglietta arriva qualche giorno dopo.",
  crumb: "Biglietto regalo",
  to: "Per",
  from: "Da",
  gift: "Cosa regali (facoltativo)",
  giftPlaceholder: "Una maglietta Sin Plomo 98",
  message: "La tua frase (facoltativa)",
  messagePlaceholder: "Per seguire la Dakar con stile, anche dal divano",
  toPlaceholder: "Il suo nome",
  fromPlaceholder: "Il tuo nome",
  print: "Stampa il biglietto",
  printHint: "Si stampa su un foglio A4. Ritaglialo lungo il bordo o piegalo a metà.",
  chooseGift: "Scegli il regalo nel negozio",
  kicker: "Regalo in arrivo",
  line1: "Hai un regalo",
  line2: "in viaggio",
  defaultGift: "Abbigliamento del team ACM Motorsport",
  onTheWay: (g) => `${g}. Viene stampato solo per te e arriva tra pochi giorni.`,
  toLabel: "Per",
  fromLabel: "Da",
  howTitle: "Come funziona",
  how: ["Scegli la maglietta o la felpa nel negozio e fai l'ordine (al suo indirizzo o al tuo).", "Compila qui il biglietto con il suo nome, il tuo e, se vuoi, una frase.", "Stampalo e mettilo insieme ai regali. Il capo arriva qualche giorno dopo."],
};

const de: GiftCardDict = {
  title: "Geschenkkarte zum Ausdrucken",
  seoTitle: "Geschenkkarte zum Ausdrucken: Last-Minute-Geschenk",
  seoDescription: "Das Geschenk kommt zu spät? Im ACM-Shop bestellen, diese Karte mit Namen und einem Satz ausfüllen, ausdrucken und zu den Geschenken legen.",
  lead: "Kommt das Geschenk erst nach dem großen Tag? Bestellen, Karte ausfüllen, ausdrucken und zu den Geschenken legen. Das T-Shirt folgt ein paar Tage später.",
  crumb: "Geschenkkarte",
  to: "Für",
  from: "Von",
  gift: "Was du schenkst (optional)",
  giftPlaceholder: "Ein Sin-Plomo-98-T-Shirt",
  message: "Dein Satz (optional)",
  messagePlaceholder: "Damit du die Dakar mit Stil verfolgst, auch vom Sofa aus",
  toPlaceholder: "Name der beschenkten Person",
  fromPlaceholder: "Dein Name",
  print: "Karte drucken",
  printHint: "Passt auf ein A4-Blatt. Am Rand ausschneiden oder in der Mitte falten.",
  chooseGift: "Geschenk im Shop aussuchen",
  kicker: "Geschenk unterwegs",
  line1: "Dein Geschenk",
  line2: "ist unterwegs",
  defaultGift: "Kleidung vom Team ACM Motorsport",
  onTheWay: (g) => `${g}. Wird nur für dich gedruckt und kommt in ein paar Tagen.`,
  toLabel: "Für",
  fromLabel: "Von",
  howTitle: "So funktioniert's",
  how: ["T-Shirt oder Hoodie im Shop aussuchen und bestellen (an die Adresse der beschenkten Person oder an deine).", "Hier die Karte mit dem Namen, deinem Namen und gern einem Satz ausfüllen.", "Ausdrucken und zu den Geschenken legen. Das Kleidungsstück kommt ein paar Tage später."],
};

const dicts: Record<Locale, GiftCardDict> = { es, en, pt, fr, it, de };
export const giftCardT = (locale: Locale): GiftCardDict => dicts[locale] ?? es;
