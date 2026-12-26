import type { Locale } from "./config";

/**
 * Página de colección "Camisetas 4x4" (/tienda/camisetas-4x4, /en/shop/4x4-t-shirts, /pt/shop/4x4-t-shirts…).
 * Responde a "camisetas 4x4", "4x4 t-shirt", "t-shirt 4x4", "maglietta 4x4", "4x4 T-Shirt"…, donde la tienda
 * general no sale porque su título es "Tienda oficial".
 * Cifras de envío solo en español (tarifa fija de España en src/content/shipping.ts); fuera, "se ve antes de pagar".
 */
export type Tees4x4T = {
  seoTitle: string;
  seoDescription: string;
  crumb: string;
  title: string;
  lead: string;
  intro: string[];
  pointsTitle: string;
  points: { title: string; text: string }[];
  gridTitle: string;
  hoodiesTitle: string;
  allShop: string;
  giftLink: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  /** Tarjeta de la tienda general que lleva aquí. */
  shopCardTitle: string;
  shopCardText: string;
};

const es: Tees4x4T = {
  seoTitle: "Camisetas 4x4 y offroad: diseños de todoterreno clásico",
  seoDescription: "Camisetas 4x4 con todoterrenos clásicos, dunas, vadeos y barro. Algodón peinado, impresas al pedir. Envío a España 4,95 €, gratis desde 60 €.",
  crumb: "Camisetas 4x4",
  title: "Camisetas 4x4.",
  lead: "Dunas, vadeos, barro y fichas técnicas. Diseños propios de un equipo que lleva un Mitsubishi Pajero de 1989 camino del Dakar.",
  intro: [
    "Aquí están todas nuestras camisetas de todoterreno juntas. Ninguna lleva logos de marcas de coches: los 4x4 están dibujados por nosotros, con el aire de los clásicos de los 80 y 90 que se ven en raids, pistas y concentraciones.",
    "Hay diseños en español y en inglés, y algunos también existen en sudadera. Cada pedido ayuda a pagar el proyecto Objetivo Dakar.",
  ],
  pointsTitle: "Lo que te llevas",
  points: [
    { title: "Algodón que se nota", text: "Camiseta unisex Bella+Canvas 3001: algodón peinado de 145 g, suave y de corte actual." },
    { title: "Se imprime para ti", text: "Estampado directo (DTG) de alta resolución que aguanta lavados. Se fabrica cuando haces el pedido, sin stock parado." },
    { title: "Envío", text: "España peninsular y Baleares: 4,95 €, gratis desde 60 €. Llega en 5 a 11 días laborables. También enviamos al resto de Europa y del mundo." },
    { title: "Sin sustos", text: "Si llega con algún fallo, te mandamos otra o te devolvemos el dinero. 14 días para devolverla." },
  ],
  gridTitle: "Todas las camisetas 4x4",
  hoodiesTitle: "Los mismos diseños, en sudadera",
  allShop: "Ver toda la tienda",
  giftLink: "¿Es un regalo? Imprime la tarjeta",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿Qué talla elijo?", a: "El corte es unisex y normal, ni ajustado ni ancho. Cada ficha tiene su guía de tallas con medidas. Si dudas entre dos, coge tu talla de siempre, o la mayor si te gusta holgada." },
    { q: "¿Cuánto tarda en llegar?", a: "Se imprime cuando haces el pedido y llega a España en 5 a 11 días laborables. El envío a la península y Baleares cuesta 4,95 € y es gratis desde 60 €." },
    { q: "¿Y si no me vale la talla?", a: "Escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de tu cuenta. Si llega con un defecto, la reponemos o te devolvemos el dinero." },
    { q: "¿Sirve para regalar a alguien del 4x4?", a: "Para eso las hacemos. Si va a llegar tarde, imprime nuestra tarjeta regalo y entrégala el día: la camiseta llega unos días después." },
  ],
  shopCardTitle: "Camisetas 4x4",
  shopCardText: "Todas las de todoterreno juntas: dunas, vadeos, barro y fichas técnicas.",
};

const en: Tees4x4T = {
  seoTitle: "4x4 T-shirts: classic off-road designs from a rally team",
  seoDescription: "4x4 and off-road t-shirts with classic 4x4s, dunes, river crossings and mud. Combed cotton, printed on demand and shipped worldwide.",
  crumb: "4x4 T-shirts",
  title: "4x4 T-shirts.",
  lead: "Dunes, river crossings, mud and spec sheets. Original designs from a team taking a 1989 Mitsubishi Pajero towards the Dakar.",
  intro: [
    "All our off-road t-shirts in one place. None of them carry car brand logos: we draw the 4x4s ourselves, in the spirit of the 80s and 90s classics you see at raids, trails and meets.",
    "Some designs are in English and some in Spanish, and some also come as a hoodie. Every order helps fund our Road to Dakar project.",
  ],
  pointsTitle: "What you get",
  points: [
    { title: "Proper cotton", text: "Unisex Bella+Canvas 3001 tee: 145 g combed cotton, soft and with a modern fit." },
    { title: "Printed for you", text: "High-resolution direct-to-garment (DTG) print that lasts wash after wash. Made when you order, no stock sitting on a shelf." },
    { title: "Shipping", text: "We ship across Europe and worldwide. You see the exact shipping price at checkout, before you pay. Usually 5 to 11 working days in Europe." },
    { title: "No nasty surprises", text: "If it arrives with a defect, we send a new one or refund you. 14 days to return it." },
  ],
  gridTitle: "All 4x4 t-shirts",
  hoodiesTitle: "The same designs, as hoodies",
  allShop: "See the whole shop",
  giftLink: "Is it a gift? Print the card",
  faqTitle: "FAQ",
  faqs: [
    { q: "Which size should I pick?", a: "It is a regular unisex fit, neither tight nor baggy. Every product page has a size guide with measurements. If you are between two sizes, take your usual one, or the bigger one for a looser fit." },
    { q: "How long does delivery take?", a: "Each t-shirt is printed when you order. In Europe it usually arrives in 5 to 11 working days. The shipping price for your country is shown at checkout." },
    { q: "What if the size is wrong?", a: "Write to us within 14 days of receiving it and we will tell you how to exchange it. Shipping the new size is on you. If it arrives with a defect, we replace it or refund you." },
    { q: "Is it a good gift for a 4x4 fan?", a: "That is what we make them for. If it will arrive late, print our gift card and hand it over on the day: the t-shirt follows a few days later." },
  ],
  shopCardTitle: "4x4 T-shirts",
  shopCardText: "All our off-road designs together: dunes, river crossings, mud and spec sheets.",
};

const pt: Tees4x4T = {
  seoTitle: "T-shirts 4x4 e offroad: desenhos de todo-o-terreno clássico",
  seoDescription: "T-shirts 4x4 com todo-o-terreno clássicos, dunas, travessias de rio e lama. Algodão penteado, impressas a pedido e enviadas para Portugal.",
  crumb: "T-shirts 4x4",
  title: "T-shirts 4x4.",
  lead: "Dunas, travessias de rio, lama e fichas técnicas. Desenhos próprios de uma equipa que leva um Mitsubishi Pajero de 1989 a caminho do Dakar.",
  intro: [
    "Aqui estão todas as nossas t-shirts (camisolas de manga curta) de todo-o-terreno. Nenhuma tem logótipos de marcas de automóveis: os 4x4 são desenhados por nós, ao estilo dos clássicos dos anos 80 e 90 que se veem em raides, trilhos e encontros.",
    "Há desenhos em espanhol e em inglês, e alguns também existem em sweatshirt. Cada encomenda ajuda a pagar o projeto Objetivo Dakar.",
  ],
  pointsTitle: "O que levas",
  points: [
    { title: "Algodão a sério", text: "T-shirt unissexo Bella+Canvas 3001: algodão penteado de 145 g, suave e de corte atual." },
    { title: "Impressa para ti", text: "Estampagem direta (DTG) de alta resolução que aguenta lavagens. É feita quando encomendas, sem stock parado." },
    { title: "Envio", text: "Enviamos para Portugal, para o resto da Europa e para todo o mundo. Vês o preço exato do envio no checkout, antes de pagar. Normalmente 5 a 11 dias úteis na Europa." },
    { title: "Sem sustos", text: "Se chegar com algum defeito, enviamos outra ou devolvemos o dinheiro. 14 dias para devolver." },
  ],
  gridTitle: "Todas as t-shirts 4x4",
  hoodiesTitle: "Os mesmos desenhos, em sweatshirt",
  allShop: "Ver a loja toda",
  giftLink: "É uma prenda? Imprime o cartão",
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "Que tamanho escolho?", a: "O corte é unissexo e normal, nem justo nem largo. Cada página de produto tem o guia de tamanhos com medidas. Se estiveres entre dois, escolhe o habitual, ou o maior se gostares mais larga." },
    { q: "Quanto tempo demora a chegar?", a: "Cada t-shirt é impressa quando encomendas. Na Europa chega normalmente em 5 a 11 dias úteis. O preço do envio para o teu país aparece no checkout." },
    { q: "E se o tamanho não servir?", a: "Escreve-nos nos 14 dias seguintes a recebê-la e dizemos-te como trocar. O envio do novo tamanho fica por tua conta. Se chegar com defeito, repomos ou devolvemos o dinheiro." },
    { q: "Serve como prenda para quem gosta de 4x4?", a: "É para isso que as fazemos. Se for chegar tarde, imprime o nosso cartão-presente e entrega-o no dia: a t-shirt chega uns dias depois." },
  ],
  shopCardTitle: "T-shirts 4x4",
  shopCardText: "Todos os nossos desenhos de todo-o-terreno juntos: dunas, rios, lama e fichas técnicas.",
};

const fr: Tees4x4T = {
  seoTitle: "T-shirts 4x4 et tout-terrain : 4x4 classiques et dunes",
  seoDescription: "T-shirts 4x4 avec des tout-terrain classiques, des dunes, des passages de gué et de la boue. Coton peigné, imprimés à la commande, livrés en France.",
  crumb: "T-shirts 4x4",
  title: "T-shirts 4x4.",
  lead: "Dunes, passages de gué, boue et fiches techniques. Des dessins originaux d'une équipe qui emmène un Mitsubishi Pajero de 1989 vers le Dakar.",
  intro: [
    "Tous nos t-shirts tout-terrain réunis. Aucun ne porte de logo de marque automobile : nous dessinons nous-mêmes les 4x4, dans l'esprit des classiques des années 80 et 90 qu'on croise en raid, sur les pistes et dans les rassemblements.",
    "Certains dessins sont en anglais, d'autres en espagnol, et certains existent aussi en sweat à capuche. Chaque commande aide à financer notre projet Objectif Dakar.",
  ],
  pointsTitle: "Ce que tu reçois",
  points: [
    { title: "Un vrai coton", text: "T-shirt unisexe Bella+Canvas 3001 : coton peigné de 145 g, doux et à la coupe actuelle." },
    { title: "Imprimé pour toi", text: "Impression directe (DTG) haute résolution qui tient au lavage. Fabriqué à la commande, sans stock qui dort." },
    { title: "Livraison", text: "Nous livrons en France, dans toute l'Europe et dans le monde. Le prix exact de la livraison s'affiche au paiement, avant de payer. En général 5 à 11 jours ouvrés en Europe." },
    { title: "Sans mauvaise surprise", text: "S'il arrive avec un défaut, on t'en envoie un autre ou on te rembourse. 14 jours pour le retourner." },
  ],
  gridTitle: "Tous les t-shirts 4x4",
  hoodiesTitle: "Les mêmes dessins, en sweat",
  allShop: "Voir toute la boutique",
  giftLink: "C'est un cadeau ? Imprime la carte",
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "Quelle taille choisir ?", a: "La coupe est unisexe et normale, ni près du corps ni ample. Chaque fiche produit a son guide des tailles avec les mesures. Si tu hésites entre deux, prends ta taille habituelle, ou la plus grande pour un tombé plus large." },
    { q: "Combien de temps pour la livraison ?", a: "Chaque t-shirt est imprimé à la commande. En Europe, il arrive en général en 5 à 11 jours ouvrés. Le prix de la livraison vers ton pays s'affiche au paiement." },
    { q: "Et si la taille ne va pas ?", a: "Écris-nous dans les 14 jours après réception et on t'explique comment l'échanger. L'envoi de la nouvelle taille est à ta charge. S'il arrive avec un défaut, on le remplace ou on te rembourse." },
    { q: "C'est une bonne idée de cadeau pour un fan de 4x4 ?", a: "C'est pour ça qu'on les fait. S'il risque d'arriver en retard, imprime notre carte cadeau et offre-la le jour J : le t-shirt suit quelques jours plus tard." },
  ],
  shopCardTitle: "T-shirts 4x4",
  shopCardText: "Tous nos dessins tout-terrain réunis : dunes, gués, boue et fiches techniques.",
};

const it: Tees4x4T = {
  seoTitle: "Magliette 4x4 e fuoristrada: disegni di 4x4 classici",
  seoDescription: "Magliette 4x4 con fuoristrada classici, dune, guadi e fango. Cotone pettinato, stampate su richiesta e spedite in Italia e in tutta Europa.",
  crumb: "Magliette 4x4",
  title: "Magliette 4x4.",
  lead: "Dune, guadi, fango e schede tecniche. Disegni originali di una squadra che porta un Mitsubishi Pajero del 1989 verso la Dakar.",
  intro: [
    "Tutte le nostre magliette fuoristrada in un unico posto. Nessuna porta loghi di marche automobilistiche: i 4x4 li disegniamo noi, nello stile dei classici anni 80 e 90 che si vedono nei raid, sulle piste e ai raduni.",
    "Ci sono disegni in inglese e in spagnolo, e alcuni esistono anche in felpa. Ogni ordine aiuta a finanziare il progetto Obiettivo Dakar.",
  ],
  pointsTitle: "Cosa ricevi",
  points: [
    { title: "Cotone vero", text: "T-shirt unisex Bella+Canvas 3001: cotone pettinato da 145 g, morbido e dal taglio moderno." },
    { title: "Stampata per te", text: "Stampa diretta (DTG) ad alta risoluzione che resiste ai lavaggi. Prodotta quando ordini, senza magazzino fermo." },
    { title: "Spedizione", text: "Spediamo in Italia, nel resto d'Europa e in tutto il mondo. Il prezzo esatto della spedizione lo vedi al checkout, prima di pagare. Di solito 5-11 giorni lavorativi in Europa." },
    { title: "Niente sorprese", text: "Se arriva difettosa, te ne mandiamo un'altra o ti rimborsiamo. 14 giorni per il reso." },
  ],
  gridTitle: "Tutte le magliette 4x4",
  hoodiesTitle: "Gli stessi disegni, in felpa",
  allShop: "Vedi tutto il negozio",
  giftLink: "È un regalo? Stampa il biglietto",
  faqTitle: "Domande frequenti",
  faqs: [
    { q: "Che taglia scelgo?", a: "Il taglio è unisex e regolare, né aderente né largo. Ogni scheda prodotto ha la sua guida alle taglie con le misure. Se sei tra due taglie, prendi la solita, o la più grande se la vuoi più comoda." },
    { q: "Quanto ci mette ad arrivare?", a: "Ogni maglietta viene stampata quando ordini. In Europa di solito arriva in 5-11 giorni lavorativi. Il prezzo della spedizione per il tuo paese compare al checkout." },
    { q: "E se la taglia non va bene?", a: "Scrivici entro 14 giorni dalla consegna e ti diciamo come cambiarla. La spedizione della nuova taglia è a tuo carico. Se arriva difettosa, la sostituiamo o ti rimborsiamo." },
    { q: "È un buon regalo per chi ama il 4x4?", a: "Le facciamo apposta. Se rischia di arrivare tardi, stampa il nostro biglietto regalo e consegnalo il giorno giusto: la maglietta arriva qualche giorno dopo." },
  ],
  shopCardTitle: "Magliette 4x4",
  shopCardText: "Tutti i nostri disegni fuoristrada insieme: dune, guadi, fango e schede tecniche.",
};

const de: Tees4x4T = {
  seoTitle: "4x4 T-Shirts: Offroad-Designs mit klassischen Geländewagen",
  seoDescription: "4x4 T-Shirts mit klassischen Geländewagen, Dünen, Wasserdurchfahrten und Schlamm. Gekämmte Baumwolle, on Demand gedruckt, Versand nach DE, AT.",
  crumb: "4x4 T-Shirts",
  title: "4x4 T-Shirts.",
  lead: "Dünen, Wasserdurchfahrten, Schlamm und Datenblätter. Eigene Designs eines Teams, das einen Mitsubishi Pajero von 1989 Richtung Dakar bringt.",
  intro: [
    "Alle unsere Offroad-T-Shirts an einem Ort. Keines trägt Logos von Automarken: Die Geländewagen zeichnen wir selbst, im Stil der Klassiker aus den 80ern und 90ern, die man bei Rallyes, auf Pisten und bei Treffen sieht.",
    "Manche Designs sind auf Englisch, andere auf Spanisch, und einige gibt es auch als Hoodie. Jede Bestellung hilft, unser Projekt Ziel Dakar zu finanzieren.",
  ],
  pointsTitle: "Was du bekommst",
  points: [
    { title: "Echte Baumwolle", text: "Unisex-T-Shirt Bella+Canvas 3001: 145 g gekämmte Baumwolle, weich und modern geschnitten." },
    { title: "Für dich gedruckt", text: "Hochauflösender Direktdruck (DTG), der viele Wäschen übersteht. Gefertigt, wenn du bestellst, ohne Lagerware." },
    { title: "Versand", text: "Wir liefern nach Deutschland, Österreich, in den Rest Europas und weltweit. Den genauen Versandpreis siehst du an der Kasse, bevor du zahlst. Meist 5 bis 11 Werktage in Europa." },
    { title: "Keine bösen Überraschungen", text: "Kommt es mit einem Fehler an, schicken wir dir ein neues oder erstatten das Geld. 14 Tage Rückgaberecht." },
  ],
  gridTitle: "Alle 4x4 T-Shirts",
  hoodiesTitle: "Dieselben Designs als Hoodie",
  allShop: "Zum ganzen Shop",
  giftLink: "Ein Geschenk? Druck die Karte aus",
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Welche Größe soll ich nehmen?", a: "Der Schnitt ist unisex und normal, weder eng noch weit. Jede Produktseite hat eine Größentabelle mit Maßen. Liegst du zwischen zwei Größen, nimm deine übliche, oder die größere für einen lockeren Sitz." },
    { q: "Wie lange dauert die Lieferung?", a: "Jedes T-Shirt wird gedruckt, wenn du bestellst. In Europa kommt es meist in 5 bis 11 Werktagen an. Den Versandpreis für dein Land siehst du an der Kasse." },
    { q: "Und wenn die Größe nicht passt?", a: "Schreib uns innerhalb von 14 Tagen nach Erhalt und wir sagen dir, wie du es umtauschst. Den Versand der neuen Größe zahlst du. Kommt es mit einem Fehler an, ersetzen wir es oder erstatten das Geld." },
    { q: "Ist das ein gutes Geschenk für 4x4-Fans?", a: "Genau dafür machen wir sie. Wenn es zu spät ankommt, druck unsere Geschenkkarte aus und überreiche sie am Tag selbst: Das T-Shirt kommt ein paar Tage später." },
  ],
  shopCardTitle: "4x4 T-Shirts",
  shopCardText: "Alle unsere Offroad-Designs zusammen: Dünen, Wasserdurchfahrten, Schlamm und Datenblätter.",
};

const dict: Record<Locale, Tees4x4T> = { es, en, pt, fr, it, de };

export function tees4x4T(locale: Locale): Tees4x4T {
  return dict[locale] ?? dict.en;
}

/** Productos de la colección: camisetas (y sudaderas) de todoterreno, por su slug de Printful (igual en todos los idiomas). */
export const TEES_4X4_SLUG = /4x4|barro|offroad|todoterreno/;
