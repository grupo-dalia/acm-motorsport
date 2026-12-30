import type { Locale } from "./config";

/**
 * Página de colección "Regalos" (/tienda/regalos, /en/shop/gifts, /pt/shop/gifts…).
 * Responde a "regalo para piloto de rally", "camiseta 4x4 regalo", "4x4 T-Shirt Geschenk", "cadeau 4x4", "regalo 4x4"…:
 * ahí Google enseña guías de regalos y páginas de categoría, y nosotros no teníamos ninguna. Sirve todo el año
 * (cumpleaños, Día del Padre, Navidad); /navidad sigue siendo la de temporada, solo en español.
 * Grupos por tipo de persona: los productos van por slug (GIFT_GROUPS) y si uno desaparece de Printful, no sale.
 * Cifras de envío solo en español (src/content/shipping.ts); fuera, "se ve antes de pagar". Nada de marcas de terceros.
 */
export type GiftGroupId = "offroad" | "dunes" | "petrolhead" | "cold";

/** Slugs de product-copy.ts por grupo (un test comprueba que existen). */
export const GIFT_GROUPS: Record<GiftGroupId, string[]> = {
  offroad: ["camiseta-mas-barro-menos-asfalto", "camiseta-overland-division-4x4", "camiseta-vadeo-sin-miedo-4x4", "camiseta-beyond-the-road-4x4", "camiseta-ficha-tecnica-4x4", "camiseta-mas-gas-menos-drama"],
  dunes: ["camiseta-dune-king-4x4", "camiseta-sin-miedo-a-la-arena-4x4", "camiseta-dunas-retro-4x4", "camiseta-send-it-4x4", "camiseta-rising-sun-4x4"],
  petrolhead: ["camiseta-club-del-cambio-manual", "camiseta-save-the-manuals", "camiseta-gasolina-en-las-venas", "camiseta-racing-culture-acm", "camiseta-eat-sleep-race-repeat", "camiseta-built-not-bought", "camiseta-no-es-ruido-es-musica", "camiseta-la-calle-es-mi-circuito"],
  cold: ["sudadera-overland-division-4x4", "sudadera-rey-del-barro-4x4", "sudadera-club-del-cambio-manual", "sudadera-gasolina-en-las-venas", "sudadera-racing-culture-acm"],
};
export const GIFT_GROUP_ORDER: GiftGroupId[] = ["offroad", "dunes", "petrolhead", "cold"];

export type GiftsT = {
  seoTitle: string;
  seoDescription: string;
  crumb: string;
  title: string;
  lead: string;
  intro: string[];
  groups: Record<GiftGroupId, { title: string; lead: string }>;
  pointsTitle: string;
  points: { title: string; text: string }[];
  cardTitle: string;
  cardText: string;
  cardCta: string;
  allShop: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  /** Tarjeta de la tienda general que lleva aquí. */
  shopCardTitle: string;
  shopCardText: string;
};

const es: GiftsT = {
  seoTitle: "Regalos 4x4 y de rally: camisetas y sudaderas para regalar",
  seoDescription: "Regalos para quien vive el 4x4, el rally o el motor: camisetas y sudaderas con diseños propios, por tipo de persona. Envío a España 4,95 €.",
  crumb: "Regalos",
  title: "Regalos para los del 4x4 y el rally.",
  lead: "Para el que sale al monte cada fin de semana, el que madruga para ver el Dakar o el que se niega a conducir un automático. Diseños propios de un equipo que lleva un Pajero de 1989 camino del Dakar.",
  intro: [
    "Hemos juntado nuestras camisetas y sudaderas por tipo de persona, para que no tengas que adivinar. Ninguna lleva logos de marcas de coches: los diseños son nuestros.",
    "Cada prenda se imprime cuando haces el pedido. Si el día del regalo llega antes que el paquete, imprime nuestra tarjeta regalo y déjala con los regalos.",
  ],
  groups: {
    offroad: { title: "Para el que tiene un 4x4 y lo saca en cada comida", lead: "El que te enseña fotos de barro como quien enseña las del bautizo y ya tiene la ruta del próximo puente en el GPS." },
    dunes: { title: "Para el que madruga en enero para ver el Dakar", lead: "Dunas, arena y saltos: para el que se sabe las etapas y baja presión a las ruedas sin que se lo diga nadie." },
    petrolhead: { title: "Para el que huele a gasolina", lead: "Cambio manual, circuito, simulador o la rotonda de su pueblo: aquí da igual." },
    cold: { title: "Para que no pase frío en el tramo", lead: "Sudaderas gruesas con capucha para las mañanas de invierno en una pista de tierra." },
  },
  pointsTitle: "Antes de regalar",
  points: [
    { title: "La talla", text: "El corte es unisex y normal. Cada ficha tiene su guía de tallas con medidas: si dudas, mira una prenda suya y compara." },
    { title: "A su casa o a la tuya", text: "Pon su dirección en el pedido y le llega directamente a él. La confirmación te llega a ti." },
    { title: "Envío", text: "España peninsular y Baleares: 4,95 €, gratis desde 60 €. Llega en 5 a 11 días laborables. También enviamos al resto de Europa y del mundo." },
    { title: "Si no le vale", text: "14 días para cambiarla desde que la recibe. Si llega con algún fallo, mandamos otra o devolvemos el dinero." },
  ],
  cardTitle: "¿El regalo llega tarde?",
  cardText: "Haz el pedido, rellena la tarjeta regalo con su nombre y una frase, imprímela y déjala con los regalos. La prenda llega unos días después.",
  cardCta: "Imprimir la tarjeta regalo",
  allShop: "Ver toda la tienda",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿Qué le regalo a alguien que hace rally o rutas 4x4?", a: "Algo que se vaya a poner: una camiseta o una sudadera con un diseño de lo suyo (barro, dunas, vadeo, cambio manual). En esta página están agrupadas por tipo de persona para que aciertes." },
    { q: "¿Cuánto tarda en llegar?", a: "Se imprime cuando haces el pedido y llega a España en 5 a 11 días laborables. Si no llega para el día, usa la tarjeta regalo imprimible." },
    { q: "¿Y si no le vale la talla?", a: "Escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de vuestra cuenta. Si llega con un defecto, la reponemos o te devolvemos el dinero." },
    { q: "¿Se la puedo mandar directamente a su casa?", a: "Sí. Pon su dirección en el pedido y le llega a él; la confirmación del pedido te llega a ti." },
  ],
  shopCardTitle: "Regalos",
  shopCardText: "Camisetas y sudaderas por tipo de persona: el del 4x4, el del Dakar, el del motor.",
};

const en: GiftsT = {
  seoTitle: "4x4 and rally gifts: T-shirts and hoodies to give",
  seoDescription: "Gifts for people who live for 4x4, rally and cars: T-shirts and hoodies with original designs, grouped by the kind of person. Shipped worldwide.",
  crumb: "Gifts",
  title: "Gifts for 4x4 and rally people.",
  lead: "For the one who hits the trails every weekend, the one who gets up early to watch the Dakar, or the one who refuses to drive an automatic. Original designs from a team taking a 1989 Pajero towards the Dakar.",
  intro: [
    "We have grouped our T-shirts and hoodies by the kind of person you are buying for, so you do not have to guess. None of them carry car brand logos: the designs are ours.",
    "Every piece is printed when you order. If the big day comes before the parcel, print our gift card and leave it with the presents.",
  ],
  groups: {
    offroad: { title: "For the one who brings up their 4x4 at every dinner", lead: "Shows you mud photos like other people show baby photos, and already has the next long weekend's route in the GPS." },
    dunes: { title: "For the one who gets up early in January to watch the Dakar", lead: "Dunes, sand and jumps: for the one who knows every stage and airs down without being told." },
    petrolhead: { title: "For the petrolhead", lead: "Manual gearbox, race track, sim rig or the roundabout in their village: it makes no difference here." },
    cold: { title: "So they stay warm at the stage", lead: "Heavy hoodies for cold winter mornings on a gravel track." },
  },
  pointsTitle: "Before you buy",
  points: [
    { title: "Size", text: "Unisex, regular fit. Every product page has a size guide with measurements: if in doubt, measure something they already wear." },
    { title: "To their door or yours", text: "Put their address on the order and it goes straight to them. The order confirmation comes to you." },
    { title: "Shipping", text: "We ship across Europe and worldwide. You see the exact shipping price at checkout, before you pay. Usually 5 to 11 working days in Europe." },
    { title: "If it does not fit", text: "14 days to exchange it after it arrives. If it arrives with a defect, we send a new one or refund you." },
  ],
  cardTitle: "Will the gift arrive late?",
  cardText: "Place the order, fill in the gift card with their name and a line, print it and leave it with the presents. The piece follows a few days later.",
  cardCta: "Print the gift card",
  allShop: "See the whole shop",
  faqTitle: "Frequently asked questions",
  faqs: [
    { q: "What do you give someone who does rally or 4x4 trips?", a: "Something they will actually wear: a T-shirt or a hoodie with a design about their thing (mud, dunes, river crossings, manual gearboxes). This page groups them by the kind of person so you get it right." },
    { q: "How long does it take?", a: "Each piece is printed when you order. In Europe it usually arrives in 5 to 11 working days. If it will not make it in time, use the printable gift card." },
    { q: "What if the size is wrong?", a: "Write to us within 14 days of receiving it and we will tell you how to exchange it. Shipping the new size is on you. If it arrives with a defect, we replace it or refund you." },
    { q: "Can I send it straight to their home?", a: "Yes. Put their address on the order and it goes to them; the order confirmation comes to you." },
  ],
  shopCardTitle: "Gifts",
  shopCardText: "T-shirts and hoodies by the kind of person: the 4x4 one, the Dakar one, the petrolhead.",
};

const pt: GiftsT = {
  seoTitle: "Presentes 4x4 e de rali: t-shirts e sweatshirts para oferecer",
  seoDescription: "Presentes para quem vive o 4x4, o rali e os carros: t-shirts e sweatshirts com desenhos próprios, por tipo de pessoa. Envio para Portugal e o mundo.",
  crumb: "Presentes",
  title: "Presentes para quem é do 4x4 e do rali.",
  lead: "Para quem vai para o monte todos os fins de semana, para quem madruga para ver o Dakar ou para quem se recusa a conduzir um automático. Desenhos próprios de uma equipa que leva um Pajero de 1989 a caminho do Dakar.",
  intro: [
    "Juntámos as nossas t-shirts e sweatshirts por tipo de pessoa, para não teres de adivinhar. Nenhuma tem logótipos de marcas de carros: os desenhos são nossos.",
    "Cada peça é impressa quando fazes a encomenda. Se o dia chegar antes da encomenda, imprime o nosso cartão de oferta e deixa-o junto às prendas.",
  ],
  groups: {
    offroad: { title: "Para quem tem um 4x4 e fala dele a cada jantar", lead: "Mostra-te fotos de lama como quem mostra as do batizado e já tem a rota do próximo feriado no GPS." },
    dunes: { title: "Para quem madruga em janeiro para ver o Dakar", lead: "Dunas, areia e saltos: para quem sabe as etapas de cor e baixa a pressão dos pneus sem ninguém lhe dizer." },
    petrolhead: { title: "Para quem cheira a gasolina", lead: "Caixa manual, circuito, simulador ou a rotunda da terra: aqui tanto faz." },
    cold: { title: "Para não passar frio no troço", lead: "Sweatshirts grossas com capuz para as manhãs de inverno numa pista de terra." },
  },
  pointsTitle: "Antes de oferecer",
  points: [
    { title: "O tamanho", text: "Corte unissexo e normal. Cada produto tem guia de tamanhos com medidas: se tiveres dúvidas, compara com uma peça que a pessoa já use." },
    { title: "Para casa dele ou para a tua", text: "Põe a morada da pessoa na encomenda e chega-lhe diretamente. A confirmação chega-te a ti." },
    { title: "Envio", text: "Enviamos para Portugal, para o resto da Europa e para todo o mundo. Vês o preço exato do envio no checkout, antes de pagar. Normalmente 5 a 11 dias úteis na Europa." },
    { title: "Se não servir", text: "14 dias para trocar depois de a receber. Se chegar com defeito, enviamos outra ou devolvemos o dinheiro." },
  ],
  cardTitle: "O presente chega tarde?",
  cardText: "Faz a encomenda, preenche o cartão de oferta com o nome e uma frase, imprime-o e deixa-o junto às prendas. A peça chega uns dias depois.",
  cardCta: "Imprimir o cartão de oferta",
  allShop: "Ver a loja toda",
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "O que oferecer a quem faz rali ou passeios 4x4?", a: "Algo que vá mesmo vestir: uma t-shirt ou uma sweatshirt com um desenho do que gosta (lama, dunas, travessias de rio, caixa manual). Nesta página estão agrupadas por tipo de pessoa para acertares." },
    { q: "Quanto tempo demora?", a: "Cada peça é impressa quando fazes a encomenda. Na Europa chega normalmente em 5 a 11 dias úteis. Se não chegar a tempo, usa o cartão de oferta para imprimir." },
    { q: "E se o tamanho não servir?", a: "Escreve-nos nos 14 dias seguintes a recebê-la e dizemos-te como trocar. O envio do novo tamanho fica por tua conta. Se chegar com defeito, repomos ou devolvemos o dinheiro." },
    { q: "Posso enviar diretamente para casa da pessoa?", a: "Sim. Põe a morada dela na encomenda e chega-lhe diretamente; a confirmação chega-te a ti." },
  ],
  shopCardTitle: "Presentes",
  shopCardText: "T-shirts e sweatshirts por tipo de pessoa: a do 4x4, a do Dakar, a dos carros.",
};

const fr: GiftsT = {
  seoTitle: "Cadeaux 4x4 et rallye : t-shirts et sweats à offrir",
  seoDescription: "Cadeaux pour les fans de 4x4, de rallye et d’automobile : t-shirts et sweats aux dessins originaux, classés par profil. Livraison en Europe et monde.",
  crumb: "Cadeaux",
  title: "Cadeaux pour les fans de 4x4 et de rallye.",
  lead: "Pour celui qui part sur les pistes chaque week-end, celle qui se lève tôt pour regarder le Dakar ou celui qui refuse de conduire une boîte auto. Dessins originaux d’une équipe qui emmène un Pajero de 1989 vers le Dakar.",
  intro: [
    "Nous avons regroupé nos t-shirts et nos sweats par profil, pour que vous n’ayez pas à deviner. Aucun ne porte de logo de marque automobile : les dessins sont les nôtres.",
    "Chaque pièce est imprimée à la commande. Si le jour J arrive avant le colis, imprimez notre carte cadeau et glissez-la avec les cadeaux.",
  ],
  groups: {
    offroad: { title: "Pour celui qui parle de son 4x4 à chaque repas", lead: "Il montre ses photos de boue comme d’autres montrent celles du baptême, et l’itinéraire du prochain pont est déjà dans le GPS." },
    dunes: { title: "Pour celui qui se lève tôt en janvier pour regarder le Dakar", lead: "Dunes, sable et sauts : pour celui qui connaît les étapes par cœur et dégonfle ses pneus sans qu’on le lui dise." },
    petrolhead: { title: "Pour celui qui a de l’essence dans les veines", lead: "Boîte manuelle, circuit, simulateur ou le rond-point du village : ici, peu importe." },
    cold: { title: "Pour qu’il n’ait pas froid au bord de la spéciale", lead: "Sweats épais à capuche pour les matins d’hiver sur une piste en terre." },
  },
  pointsTitle: "Avant d’offrir",
  points: [
    { title: "La taille", text: "Coupe unisexe classique. Chaque fiche a son guide des tailles avec les mesures : en cas de doute, comparez avec un vêtement qu’il porte déjà." },
    { title: "Chez lui ou chez vous", text: "Mettez son adresse dans la commande et le colis arrive directement chez lui. La confirmation arrive chez vous." },
    { title: "Livraison", text: "Nous livrons en France, dans toute l’Europe et dans le monde. Le prix exact de la livraison s’affiche au paiement, avant de payer. En général 5 à 11 jours ouvrés en Europe." },
    { title: "Si ça ne va pas", text: "14 jours pour l’échanger après réception. S’il arrive avec un défaut, nous en renvoyons un ou nous vous remboursons." },
  ],
  cardTitle: "Le cadeau arrivera en retard ?",
  cardText: "Passez commande, remplissez la carte cadeau avec son prénom et un mot, imprimez-la et glissez-la avec les cadeaux. La pièce suit quelques jours plus tard.",
  cardCta: "Imprimer la carte cadeau",
  allShop: "Voir toute la boutique",
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "Quoi offrir à quelqu’un qui fait du rallye ou du 4x4 ?", a: "Quelque chose qu’il portera vraiment : un t-shirt ou un sweat avec un dessin qui lui parle (boue, dunes, passages de gué, boîte manuelle). Sur cette page, ils sont classés par profil pour ne pas vous tromper." },
    { q: "Combien de temps pour la livraison ?", a: "Chaque pièce est imprimée à la commande. En Europe, elle arrive en général en 5 à 11 jours ouvrés. Si elle n’arrive pas à temps, utilisez la carte cadeau à imprimer." },
    { q: "Et si la taille ne va pas ?", a: "Écrivez-nous dans les 14 jours suivant la réception et nous vous expliquons comment l’échanger. L’envoi de la nouvelle taille est à votre charge. S’il arrive avec un défaut, nous le remplaçons ou vous remboursons." },
    { q: "Puis-je l’envoyer directement chez lui ?", a: "Oui. Mettez son adresse dans la commande et le colis arrive chez lui ; la confirmation de commande arrive chez vous." },
  ],
  shopCardTitle: "Cadeaux",
  shopCardText: "T-shirts et sweats par profil : le fan de 4x4, le fan du Dakar, le passionné d’auto.",
};

const it: GiftsT = {
  seoTitle: "Regali 4x4 e rally: magliette e felpe da regalare",
  seoDescription: "Regali per chi vive il 4x4, il rally e i motori: magliette e felpe con disegni originali, divise per tipo di persona. Spedizione in Europa e nel mondo.",
  crumb: "Regali",
  title: "Regali per chi ama il 4x4 e il rally.",
  lead: "Per chi va in fuoristrada ogni fine settimana, per chi si sveglia presto per guardare la Dakar o per chi si rifiuta di guidare un automatico. Disegni originali di una squadra che porta un Pajero del 1989 verso la Dakar.",
  intro: [
    "Abbiamo raggruppato magliette e felpe per tipo di persona, così non devi tirare a indovinare. Nessuna porta loghi di marche d’auto: i disegni sono nostri.",
    "Ogni capo viene stampato quando ordini. Se il giorno del regalo arriva prima del pacco, stampa il nostro biglietto regalo e lascialo con i regali.",
  ],
  groups: {
    offroad: { title: "Per chi parla del suo 4x4 a ogni cena", lead: "Ti mostra le foto del fango come altri mostrano quelle del battesimo, e ha già il percorso del prossimo ponte nel GPS." },
    dunes: { title: "Per chi si sveglia presto a gennaio per guardare la Dakar", lead: "Dune, sabbia e salti: per chi conosce le tappe a memoria e sgonfia le gomme senza che nessuno glielo dica." },
    petrolhead: { title: "Per chi ha la benzina nelle vene", lead: "Cambio manuale, circuito, simulatore o la rotonda del paese: qui non fa differenza." },
    cold: { title: "Per non avere freddo lungo la speciale", lead: "Felpe pesanti con cappuccio per le mattine d’inverno su una pista sterrata." },
  },
  pointsTitle: "Prima di regalare",
  points: [
    { title: "La taglia", text: "Vestibilità unisex regolare. Ogni scheda ha la sua guida alle taglie con le misure: se hai dubbi, confronta con un capo che porta già." },
    { title: "A casa sua o a casa tua", text: "Metti il suo indirizzo nell’ordine e il pacco arriva direttamente a lui. La conferma arriva a te." },
    { title: "Spedizione", text: "Spediamo in Italia, nel resto d’Europa e in tutto il mondo. Il prezzo esatto della spedizione lo vedi al checkout, prima di pagare. Di solito 5-11 giorni lavorativi in Europa." },
    { title: "Se non va bene", text: "14 giorni per cambiarla da quando arriva. Se arriva con un difetto, ne mandiamo un’altra o ti rimborsiamo." },
  ],
  cardTitle: "Il regalo arriva in ritardo?",
  cardText: "Fai l’ordine, compila il biglietto regalo con il suo nome e una frase, stampalo e lascialo con i regali. Il capo arriva qualche giorno dopo.",
  cardCta: "Stampa il biglietto regalo",
  allShop: "Vedi tutto il negozio",
  faqTitle: "Domande frequenti",
  faqs: [
    { q: "Cosa regalare a chi fa rally o gite in 4x4?", a: "Qualcosa che indosserà davvero: una maglietta o una felpa con un disegno della sua passione (fango, dune, guadi, cambio manuale). In questa pagina sono divise per tipo di persona, così vai sul sicuro." },
    { q: "Quanto ci mette ad arrivare?", a: "Ogni capo viene stampato quando ordini. In Europa arriva di solito in 5-11 giorni lavorativi. Se non arriva in tempo, usa il biglietto regalo da stampare." },
    { q: "E se la taglia non va bene?", a: "Scrivici entro 14 giorni dal ricevimento e ti diciamo come cambiarla. La spedizione della nuova taglia è a tuo carico. Se arriva con un difetto, la sostituiamo o ti rimborsiamo." },
    { q: "Posso spedirla direttamente a casa sua?", a: "Sì. Metti il suo indirizzo nell’ordine e arriva a lui; la conferma d’ordine arriva a te." },
  ],
  shopCardTitle: "Regali",
  shopCardText: "Magliette e felpe per tipo di persona: chi ama il 4x4, la Dakar, i motori.",
};

const de: GiftsT = {
  seoTitle: "4x4 Geschenke und Rallye-Geschenke: T-Shirts und Hoodies",
  seoDescription: "Geschenke für alle, die 4x4, Rallye und Autos lieben: T-Shirts und Hoodies mit eigenen Designs, nach Typ sortiert. Versand nach DE, AT und weltweit.",
  crumb: "Geschenke",
  title: "Geschenke für 4x4- und Rallye-Fans.",
  lead: "Für den, der jedes Wochenende ins Gelände fährt, die, die im Januar früh aufsteht, um die Dakar zu sehen, oder den, der sich weigert, Automatik zu fahren. Eigene Designs eines Teams, das einen Pajero von 1989 Richtung Dakar bringt.",
  intro: [
    "Wir haben unsere T-Shirts und Hoodies nach Typ sortiert, damit du nicht raten musst. Keins trägt Logos von Automarken: Die Designs sind unsere eigenen.",
    "Jedes Stück wird gedruckt, wenn du bestellst. Kommt der große Tag vor dem Paket, druck unsere Geschenkkarte aus und leg sie zu den Geschenken.",
  ],
  groups: {
    offroad: { title: "Für den, der bei jedem Essen von seinem 4x4 erzählt", lead: "Zeigt dir Schlammfotos wie andere Taufbilder und hat die Route fürs nächste lange Wochenende schon im GPS." },
    dunes: { title: "Für den, der im Januar früh aufsteht, um die Dakar zu sehen", lead: "Dünen, Sand und Sprünge: für den, der alle Etappen kennt und Luft ablässt, ohne dass es ihm jemand sagt." },
    petrolhead: { title: "Für den mit Benzin im Blut", lead: "Schaltgetriebe, Rennstrecke, Simulator oder der Kreisel im Dorf: Hier ist das egal." },
    cold: { title: "Damit er an der Strecke nicht friert", lead: "Dicke Hoodies mit Kapuze für kalte Wintermorgen auf der Schotterpiste." },
  },
  pointsTitle: "Bevor du schenkst",
  points: [
    { title: "Die Größe", text: "Unisex, normale Passform. Jede Produktseite hat eine Größentabelle mit Maßen: Im Zweifel mit einem Teil vergleichen, das er schon trägt." },
    { title: "Zu ihm oder zu dir", text: "Gib seine Adresse bei der Bestellung an und das Paket geht direkt zu ihm. Die Bestätigung bekommst du." },
    { title: "Versand", text: "Wir liefern nach Deutschland, Österreich, in den Rest Europas und weltweit. Den genauen Versandpreis siehst du an der Kasse, bevor du zahlst. Meist 5 bis 11 Werktage in Europa." },
    { title: "Wenn es nicht passt", text: "14 Tage zum Umtauschen ab Erhalt. Kommt es mit einem Fehler an, schicken wir ein neues oder erstatten das Geld." },
  ],
  cardTitle: "Kommt das Geschenk zu spät?",
  cardText: "Bestell, füll die Geschenkkarte mit seinem Namen und einem Satz aus, druck sie aus und leg sie zu den Geschenken. Das Stück kommt ein paar Tage später.",
  cardCta: "Geschenkkarte drucken",
  allShop: "Den ganzen Shop ansehen",
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Was schenkt man jemandem, der Rallye oder 4x4-Touren fährt?", a: "Etwas, das er wirklich trägt: ein T-Shirt oder einen Hoodie mit einem Design zu seinem Ding (Schlamm, Dünen, Wasserdurchfahrten, Schaltgetriebe). Auf dieser Seite sind sie nach Typ sortiert, damit es passt." },
    { q: "Wie lange dauert die Lieferung?", a: "Jedes Stück wird gedruckt, wenn du bestellst. In Europa kommt es meist in 5 bis 11 Werktagen an. Wenn es nicht rechtzeitig ankommt, nimm die Geschenkkarte zum Ausdrucken." },
    { q: "Und wenn die Größe nicht passt?", a: "Schreib uns innerhalb von 14 Tagen nach Erhalt und wir sagen dir, wie du es umtauschst. Den Versand der neuen Größe zahlst du. Kommt es mit einem Fehler an, ersetzen wir es oder erstatten das Geld." },
    { q: "Kann ich es direkt zu ihm nach Hause schicken?", a: "Ja. Gib seine Adresse bei der Bestellung an und es geht zu ihm; die Bestellbestätigung bekommst du." },
  ],
  shopCardTitle: "Geschenke",
  shopCardText: "T-Shirts und Hoodies nach Typ: für 4x4-Fans, Dakar-Fans und Autoverrückte.",
};

const dict: Record<Locale, GiftsT> = { es, en, pt, fr, it, de };

export function giftsT(locale: Locale): GiftsT {
  return dict[locale];
}
