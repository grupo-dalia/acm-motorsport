import type { Locale } from "./config";

/**
 * Página de colección "Sudaderas" (/tienda/sudaderas, /en/shop/hoodies, /pt/shop/hoodies…).
 * Responde a "sudaderas 4x4", "sudadera rally", "4x4 hoodie", "sweat 4x4", "felpa 4x4", "4x4 Hoodie"…: en enero es lo que
 * se busca para el frío, y Google enseña páginas de categoría, no fichas sueltas.
 * Cifras de envío solo en español (tarifa fija de España en src/content/shipping.ts); fuera, "se ve antes de pagar".
 * Datos de la prenda: los de product-copy (Cotton Heritage M2580). No inventar gramajes ni composiciones.
 */
export type HoodiesT = {
  seoTitle: string;
  seoDescription: string;
  crumb: string;
  title: string;
  lead: string;
  intro: string[];
  pointsTitle: string;
  points: { title: string; text: string }[];
  gridTitle: string;
  teesTitle: string;
  teesText: string;
  allShop: string;
  giftLink: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  /** Tarjeta de la tienda general que lleva aquí. */
  shopCardTitle: string;
  shopCardText: string;
};

const es: HoodiesT = {
  seoTitle: "Sudaderas 4x4 y de motor con capucha · equipo de rally",
  seoDescription: "Sudaderas 4x4, de rally y de motor con capucha: felpa gruesa y bolsillo canguro, impresas al pedir. Envío a España 4,95 €, gratis desde 60 €.",
  crumb: "Sudaderas",
  title: "Sudaderas 4x4 y de motor.",
  lead: "Para madrugones de tramo, noches de acampada y rutas de invierno. Diseños propios de un equipo que lleva un Mitsubishi Pajero de 1989 camino del Dakar.",
  intro: [
    "Aquí están todas nuestras sudaderas juntas: las de todoterreno (Overland Division, Rey del Barro) y las de motor (Club del Cambio Manual, Racing Culture, Gasolina en las venas). Ninguna lleva logos de marcas de coches: los diseños son nuestros.",
    "Todas tienen capucha, el logo pequeño de ACM Motorsport en el pecho y el diseño grande en la espalda. Cada pedido ayuda a pagar el proyecto Objetivo Dakar.",
  ],
  pointsTitle: "Lo que te llevas",
  points: [
    { title: "Felpa que abriga", text: "Sudadera con capucha unisex Cotton Heritage M2580: felpa gruesa con interior cepillado y bolsillo canguro." },
    { title: "Se imprime para ti", text: "Estampado directo (DTG) de alta resolución que aguanta lavados. Se fabrica cuando haces el pedido, sin stock parado." },
    { title: "Envío", text: "España peninsular y Baleares: 4,95 €, gratis desde 60 €. Llega en 5 a 11 días laborables. También enviamos al resto de Europa y del mundo." },
    { title: "Sin sustos", text: "Si llega con algún fallo, te mandamos otra o te devolvemos el dinero. 14 días para devolverla." },
  ],
  gridTitle: "Todas las sudaderas",
  teesTitle: "¿Mejor de manga corta?",
  teesText: "Ver las camisetas 4x4",
  allShop: "Ver toda la tienda",
  giftLink: "¿Es un regalo? Imprime la tarjeta",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿Qué talla elijo?", a: "El corte es unisex y normal. Cada ficha tiene su guía de tallas con medidas. Si la quieres para llevar algo debajo o te gusta holgada, coge una talla más." },
    { q: "¿Cuánto tarda en llegar?", a: "Se imprime cuando haces el pedido y llega a España en 5 a 11 días laborables. El envío a la península y Baleares cuesta 4,95 € y es gratis desde 60 €." },
    { q: "¿Y si no me vale la talla?", a: "Escríbenos en los 14 días siguientes a recibirla y te decimos cómo cambiarla. El envío de la talla nueva corre de tu cuenta. Si llega con un defecto, la reponemos o te devolvemos el dinero." },
    { q: "¿Hay los mismos diseños en camiseta?", a: "Sí: todos los diseños de sudadera existen también en camiseta. Las de todoterreno están juntas en la página de camisetas 4x4." },
  ],
  shopCardTitle: "Sudaderas",
  shopCardText: "Con capucha y felpa gruesa: las de todoterreno y las de motor, juntas.",
};

const en: HoodiesT = {
  seoTitle: "4x4 and motorsport hoodies, designed by a rally team",
  seoDescription: "4x4, rally and car culture hoodies: heavy brushed fleece, kangaroo pocket, printed on demand and shipped worldwide. Original designs, no car logos.",
  crumb: "Hoodies",
  title: "4x4 and motorsport hoodies.",
  lead: "For early starts at the stage, cold nights camping and winter trails. Original designs from a team taking a 1989 Mitsubishi Pajero towards the Dakar.",
  intro: [
    "All our hoodies in one place: the off-road ones (Overland Division, Rey del Barro) and the car culture ones (Club del Cambio Manual, Racing Culture, Gasolina en las venas). None of them carry car brand logos: the designs are ours.",
    "Every hoodie has a small ACM Motorsport logo on the chest and the big design on the back. Every order helps fund our Road to Dakar project.",
  ],
  pointsTitle: "What you get",
  points: [
    { title: "Warm fleece", text: "Cotton Heritage M2580 unisex hoodie: heavy brushed fleece and kangaroo pocket." },
    { title: "Printed for you", text: "High-resolution direct-to-garment (DTG) print that lasts wash after wash. Made when you order, no stock sitting on a shelf." },
    { title: "Shipping", text: "We ship across Europe and worldwide. You see the exact shipping price at checkout, before you pay. Usually 5 to 11 working days in Europe." },
    { title: "No nasty surprises", text: "If it arrives with a defect, we send a new one or refund you. 14 days to return it." },
  ],
  gridTitle: "All hoodies",
  teesTitle: "Prefer short sleeves?",
  teesText: "See the 4x4 t-shirts",
  allShop: "See the whole shop",
  giftLink: "Is it a gift? Print the card",
  faqTitle: "FAQ",
  faqs: [
    { q: "Which size should I pick?", a: "It is a regular unisex fit. Every product page has a size guide with measurements. If you want to wear a layer underneath or like it loose, go one size up." },
    { q: "How long does delivery take?", a: "Each hoodie is printed when you order. In Europe it usually arrives in 5 to 11 working days. The shipping price for your country is shown at checkout." },
    { q: "What if the size is wrong?", a: "Write to us within 14 days of receiving it and we will tell you how to exchange it. Shipping the new size is on you. If it arrives with a defect, we replace it or refund you." },
    { q: "Are the same designs available as t-shirts?", a: "Yes: every hoodie design also exists as a t-shirt. The off-road ones are together on the 4x4 t-shirts page." },
  ],
  shopCardTitle: "Hoodies",
  shopCardText: "Heavy fleece with a hood: off-road and car culture designs, together.",
};

const pt: HoodiesT = {
  seoTitle: "Sweatshirts 4x4 e de motor com capuz · equipa de rali",
  seoDescription: "Sweatshirts 4x4, de rali e de motor com capuz: felpa grossa e bolso canguru, impressas a pedido e enviadas para Portugal. Desenhos próprios.",
  crumb: "Sweatshirts",
  title: "Sweatshirts 4x4 e de motor.",
  lead: "Para madrugadas de troço, noites de acampamento e trilhos de inverno. Desenhos próprios de uma equipa que leva um Mitsubishi Pajero de 1989 a caminho do Dakar.",
  intro: [
    "Aqui estão todas as nossas sweatshirts: as de todo-o-terreno (Overland Division, Rey del Barro) e as de motor (Club del Cambio Manual, Racing Culture, Gasolina en las venas). Nenhuma tem logótipos de marcas de automóveis: os desenhos são nossos.",
    "Todas têm capuz, o logo pequeno da ACM Motorsport no peito e o desenho grande nas costas. Cada encomenda ajuda a pagar o projeto Objetivo Dakar.",
  ],
  pointsTitle: "O que levas",
  points: [
    { title: "Felpa que aquece", text: "Sweatshirt com capuz unissexo Cotton Heritage M2580: felpa grossa e bolso canguru." },
    { title: "Impressa para ti", text: "Estampagem direta (DTG) de alta resolução que aguenta lavagens. É feita quando encomendas, sem stock parado." },
    { title: "Envio", text: "Enviamos para Portugal, para o resto da Europa e para todo o mundo. Vês o preço exato do envio no checkout, antes de pagar. Normalmente 5 a 11 dias úteis na Europa." },
    { title: "Sem sustos", text: "Se chegar com algum defeito, enviamos outra ou devolvemos o dinheiro. 14 dias para devolver." },
  ],
  gridTitle: "Todas as sweatshirts",
  teesTitle: "Preferes manga curta?",
  teesText: "Ver as t-shirts 4x4",
  allShop: "Ver a loja toda",
  giftLink: "É uma prenda? Imprime o cartão",
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "Que tamanho escolho?", a: "O corte é unissexo e normal. Cada página de produto tem o guia de tamanhos com medidas. Se a queres para levar algo por baixo ou gostas larga, escolhe um tamanho acima." },
    { q: "Quanto tempo demora a chegar?", a: "Cada sweatshirt é impressa quando encomendas. Na Europa chega normalmente em 5 a 11 dias úteis. O preço do envio para o teu país aparece no checkout." },
    { q: "E se o tamanho não servir?", a: "Escreve-nos nos 14 dias seguintes a recebê-la e dizemos-te como trocar. O envio do novo tamanho fica por tua conta. Se chegar com defeito, repomos ou devolvemos o dinheiro." },
    { q: "Há os mesmos desenhos em t-shirt?", a: "Sim: todos os desenhos de sweatshirt existem também em t-shirt. Os de todo-o-terreno estão juntos na página de t-shirts 4x4." },
  ],
  shopCardTitle: "Sweatshirts",
  shopCardText: "Com capuz e felpa grossa: as de todo-o-terreno e as de motor, juntas.",
};

const fr: HoodiesT = {
  seoTitle: "Sweats 4x4 et sport auto à capuche · équipe de rallye",
  seoDescription: "Sweats 4x4, rallye et sport auto à capuche : molleton épais et poche kangourou, imprimés à la commande et livrés en France. Dessins originaux.",
  crumb: "Sweats",
  title: "Sweats 4x4 et sport auto.",
  lead: "Pour les départs à l'aube, les nuits en bivouac et les pistes en hiver. Des dessins originaux d'une équipe qui emmène un Mitsubishi Pajero de 1989 vers le Dakar.",
  intro: [
    "Tous nos sweats réunis : les tout-terrain (Overland Division, Rey del Barro) et les sport auto (Club del Cambio Manual, Racing Culture, Gasolina en las venas). Aucun ne porte de logo de marque automobile : les dessins sont les nôtres.",
    "Tous ont une capuche, le petit logo ACM Motorsport sur la poitrine et le grand dessin dans le dos. Chaque commande aide à financer notre projet Objectif Dakar.",
  ],
  pointsTitle: "Ce que tu reçois",
  points: [
    { title: "Un molleton qui tient chaud", text: "Sweat à capuche unisexe Cotton Heritage M2580 : molleton épais et poche kangourou." },
    { title: "Imprimé pour toi", text: "Impression directe (DTG) haute résolution qui tient au lavage. Fabriqué à la commande, sans stock qui dort." },
    { title: "Livraison", text: "Nous livrons en France, dans toute l'Europe et dans le monde. Le prix exact de la livraison s'affiche au paiement, avant de payer. En général 5 à 11 jours ouvrés en Europe." },
    { title: "Sans mauvaise surprise", text: "S'il arrive avec un défaut, on t'en envoie un autre ou on te rembourse. 14 jours pour le retourner." },
  ],
  gridTitle: "Tous les sweats",
  teesTitle: "Plutôt manches courtes ?",
  teesText: "Voir les t-shirts 4x4",
  allShop: "Voir toute la boutique",
  giftLink: "C'est un cadeau ? Imprime la carte",
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "Quelle taille choisir ?", a: "La coupe est unisexe et normale. Chaque fiche produit a son guide des tailles avec les mesures. Si tu veux porter une couche en dessous ou l'aimes ample, prends une taille au-dessus." },
    { q: "Combien de temps pour la livraison ?", a: "Chaque sweat est imprimé à la commande. En Europe, il arrive en général en 5 à 11 jours ouvrés. Le prix de la livraison vers ton pays s'affiche au paiement." },
    { q: "Et si la taille ne va pas ?", a: "Écris-nous dans les 14 jours après réception et on t'explique comment l'échanger. L'envoi de la nouvelle taille est à ta charge. S'il arrive avec un défaut, on le remplace ou on te rembourse." },
    { q: "Les mêmes dessins existent-ils en t-shirt ?", a: "Oui : tous les dessins de sweat existent aussi en t-shirt. Les tout-terrain sont réunis sur la page des t-shirts 4x4." },
  ],
  shopCardTitle: "Sweats",
  shopCardText: "À capuche, en molleton épais : tout-terrain et sport auto, réunis.",
};

const it: HoodiesT = {
  seoTitle: "Felpe 4x4 e motorsport con cappuccio · squadra di rally",
  seoDescription: "Felpe 4x4, rally e motori con cappuccio: felpa spessa e tasca a marsupio, stampate su richiesta e spedite in Italia e in Europa. Disegni originali.",
  crumb: "Felpe",
  title: "Felpe 4x4 e motorsport.",
  lead: "Per le partenze all'alba, le notti in tenda e le piste d'inverno. Disegni originali di una squadra che porta un Mitsubishi Pajero del 1989 verso la Dakar.",
  intro: [
    "Tutte le nostre felpe in un unico posto: quelle fuoristrada (Overland Division, Rey del Barro) e quelle a tema motori (Club del Cambio Manual, Racing Culture, Gasolina en las venas). Nessuna porta loghi di marche automobilistiche: i disegni sono nostri.",
    "Tutte hanno il cappuccio, il piccolo logo ACM Motorsport sul petto e il disegno grande sulla schiena. Ogni ordine aiuta a finanziare il progetto Obiettivo Dakar.",
  ],
  pointsTitle: "Cosa ricevi",
  points: [
    { title: "Felpa che scalda", text: "Felpa con cappuccio unisex Cotton Heritage M2580: felpa spessa e tasca a marsupio." },
    { title: "Stampata per te", text: "Stampa diretta (DTG) ad alta risoluzione che resiste ai lavaggi. Prodotta quando ordini, senza magazzino fermo." },
    { title: "Spedizione", text: "Spediamo in Italia, nel resto d'Europa e in tutto il mondo. Il prezzo esatto della spedizione lo vedi al checkout, prima di pagare. Di solito 5-11 giorni lavorativi in Europa." },
    { title: "Niente sorprese", text: "Se arriva difettosa, te ne mandiamo un'altra o ti rimborsiamo. 14 giorni per il reso." },
  ],
  gridTitle: "Tutte le felpe",
  teesTitle: "Meglio a maniche corte?",
  teesText: "Vedi le magliette 4x4",
  allShop: "Vedi tutto il negozio",
  giftLink: "È un regalo? Stampa il biglietto",
  faqTitle: "Domande frequenti",
  faqs: [
    { q: "Che taglia scelgo?", a: "Il taglio è unisex e regolare. Ogni scheda prodotto ha la sua guida alle taglie con le misure. Se vuoi portarci qualcosa sotto o la preferisci comoda, prendi una taglia in più." },
    { q: "Quanto ci mette ad arrivare?", a: "Ogni felpa viene stampata quando ordini. In Europa di solito arriva in 5-11 giorni lavorativi. Il prezzo della spedizione per il tuo paese compare al checkout." },
    { q: "E se la taglia non va bene?", a: "Scrivici entro 14 giorni dalla consegna e ti diciamo come cambiarla. La spedizione della nuova taglia è a tuo carico. Se arriva difettosa, la sostituiamo o ti rimborsiamo." },
    { q: "Gli stessi disegni ci sono anche in maglietta?", a: "Sì: tutti i disegni delle felpe esistono anche in maglietta. Quelli fuoristrada sono insieme nella pagina delle magliette 4x4." },
  ],
  shopCardTitle: "Felpe",
  shopCardText: "Con cappuccio e felpa spessa: fuoristrada e motori, insieme.",
};

const de: HoodiesT = {
  seoTitle: "4x4 Hoodies und Motorsport-Hoodies von einem Rallye-Team",
  seoDescription: "4x4-, Rallye- und Motorsport-Hoodies: dickes Fleece, Kängurutasche, on Demand gedruckt, Versand nach DE, AT und weltweit. Eigene Designs.",
  crumb: "Hoodies",
  title: "4x4 und Motorsport-Hoodies.",
  lead: "Für frühe Starts an der Etappe, kalte Nächte im Camp und Pisten im Winter. Eigene Designs eines Teams, das einen Mitsubishi Pajero von 1989 Richtung Dakar bringt.",
  intro: [
    "Alle unsere Hoodies an einem Ort: die Offroad-Designs (Overland Division, Rey del Barro) und die Motorsport-Designs (Club del Cambio Manual, Racing Culture, Gasolina en las venas). Keiner trägt Logos von Automarken: Die Designs sind unsere eigenen.",
    "Jeder Hoodie hat eine Kapuze, ein kleines ACM-Motorsport-Logo auf der Brust und das große Design auf dem Rücken. Jede Bestellung hilft, unser Projekt Ziel Dakar zu finanzieren.",
  ],
  pointsTitle: "Was du bekommst",
  points: [
    { title: "Warmes Fleece", text: "Unisex-Hoodie Cotton Heritage M2580: dickes Fleece und Kängurutasche." },
    { title: "Für dich gedruckt", text: "Hochauflösender Direktdruck (DTG), der viele Wäschen übersteht. Gefertigt, wenn du bestellst, ohne Lagerware." },
    { title: "Versand", text: "Wir liefern nach Deutschland, Österreich, in den Rest Europas und weltweit. Den genauen Versandpreis siehst du an der Kasse, bevor du zahlst. Meist 5 bis 11 Werktage in Europa." },
    { title: "Keine bösen Überraschungen", text: "Kommt er mit einem Fehler an, schicken wir dir einen neuen oder erstatten das Geld. 14 Tage Rückgaberecht." },
  ],
  gridTitle: "Alle Hoodies",
  teesTitle: "Lieber kurzärmlig?",
  teesText: "Zu den 4x4 T-Shirts",
  allShop: "Zum ganzen Shop",
  giftLink: "Ein Geschenk? Druck die Karte aus",
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Welche Größe soll ich nehmen?", a: "Der Schnitt ist unisex und normal. Jede Produktseite hat eine Größentabelle mit Maßen. Wenn du etwas darunter tragen willst oder es locker magst, nimm eine Größe größer." },
    { q: "Wie lange dauert die Lieferung?", a: "Jeder Hoodie wird gedruckt, wenn du bestellst. In Europa kommt er meist in 5 bis 11 Werktagen an. Den Versandpreis für dein Land siehst du an der Kasse." },
    { q: "Und wenn die Größe nicht passt?", a: "Schreib uns innerhalb von 14 Tagen nach Erhalt und wir sagen dir, wie du ihn umtauschst. Den Versand der neuen Größe zahlst du. Kommt er mit einem Fehler an, ersetzen wir ihn oder erstatten das Geld." },
    { q: "Gibt es dieselben Designs als T-Shirt?", a: "Ja: Jedes Hoodie-Design gibt es auch als T-Shirt. Die Offroad-Designs findest du gesammelt auf der Seite mit den 4x4 T-Shirts." },
  ],
  shopCardTitle: "Hoodies",
  shopCardText: "Mit Kapuze und dickem Fleece: Offroad- und Motorsport-Designs zusammen.",
};

const dict: Record<Locale, HoodiesT> = { es, en, pt, fr, it, de };

export function hoodiesT(locale: Locale): HoodiesT {
  return dict[locale] ?? dict.en;
}
