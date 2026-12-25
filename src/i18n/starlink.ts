import type { Locale } from "./config";

/**
 * Página de aterrizaje del referido de Starlink (/starlink, /en/starlink, /pt/starlink…).
 * Regla (decidida con Andrés el 12/12/2026): el enlace es de una cuenta española. En español se da la cifra
 * que muestra Starlink en su invitación; en los demás idiomas NO se ponen precios ni importes de recompensa,
 * porque cambian por país y cada pocas semanas: "depende de tu país, lo ves antes de pagar".
 */
export type StarlinkT = {
  seoTitle: string;
  seoDescription: string;
  crumb: string;
  title: string;
  lead: string;
  cta: string;
  note: string;
  howTitle: string;
  steps: { title: string; text: string }[];
  roofTitle: string;
  roofText: string;
  videoTitle: string;
  guidesTitle: string;
  guidesLead: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  disclosure: string;
};

const REWARD_ES = "45 €";

const es: StarlinkT = {
  seoTitle: `Starlink con ${REWARD_ES} de regalo: enlace de referido`,
  seoDescription: `Date de alta en Starlink con nuestro enlace de referido y consigue ${REWARD_ES} en efectivo o en saldo de servicio. Lo llevamos en el techo de un Pajero de rally.`,
  crumb: "Starlink",
  title: `Starlink con ${REWARD_ES} de regalo.`,
  lead: `Entra desde nuestro enlace de referido, date de alta y Starlink te da ${REWARD_ES} en efectivo o en saldo de servicio.`,
  cta: `Conseguir ${REWARD_ES} con Starlink`,
  note: "Enlace de referido · actualizado en octubre de 2026",
  howTitle: "Cómo funciona",
  steps: [
    { title: "1. Entra desde el enlace", text: "Te lleva a la web oficial de Starlink con nuestro referido ya puesto. No hay que copiar ningún código." },
    { title: "2. Elige kit y tarifa", text: "Residencial o itinerante, antena estándar o Mini. El precio es el mismo que entrando directamente." },
    { title: "3. Completa el alta", text: `Cuando se cumplan las condiciones de Starlink, recibes ${REWARD_ES} en efectivo o en saldo de servicio.` },
  ],
  roofTitle: "La llevamos en el techo de un coche de rally",
  roofText: "No te lo recomendamos desde un sofá. Nuestro Starlink Mini va montado en un Mitsubishi Pajero MK1 de 1989 que compite en rally todoterreno. Nos da conexión en pista para el GPS de regularidad, para subir vídeo y para emitir en directo.",
  videoTitle: "Instalación de Starlink Mini en el Pajero",
  guidesTitle: "Guías de Starlink probadas por nosotros",
  guidesLead: "Starlink Mini en el techo de un 4x4 de rally y Starlink Estándar en el tejado de casa. Instalación, consumo, planes y velocidad real.",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: `¿Cómo consigo los ${REWARD_ES} de Starlink?`, a: `Entrando en Starlink desde nuestro enlace de referido y completando el alta. Según el propio mensaje de invitación de Starlink, al registrarte así obtienes ${REWARD_ES} en efectivo o en saldo de servicio. Se aplican los términos de Starlink, que pueden cambiar según país y tarifa.` },
    { q: "¿Es un código de descuento?", a: "No hace falta escribir ningún código. El referido va dentro del enlace: basta con entrar desde él y completar el alta en la web oficial de Starlink." },
    { q: "¿Pago más por usar el enlace?", a: "No. Pagas lo mismo que entrando directamente en starlink.com. Nosotros también recibimos una recompensa de Starlink por recomendarlo, y eso ayuda a financiar el proyecto Objetivo Dakar." },
    { q: "¿Funciona Starlink Mini en un coche en movimiento?", a: "Lo usamos en el techo del Pajero. En el vídeo de esta página tienes la instalación y una prueba real en marcha, con lo que funciona y lo que no." },
    { q: "¿Dónde se monta en un todoterreno?", a: "Donde vea el cielo sin obstáculos y se pueda sellar bien. En nuestro Pajero va en la parte delantera del techo, porque la trasera tiene techo solar." },
  ],
  disclosure: "Transparencia: este es un enlace de referido de Andrés Cubero Moreno. Si te das de alta a través de él, Starlink nos da una recompensa sin coste extra para ti. Importes y condiciones según los términos vigentes de Starlink en tu país; ACM Motorsport no está afiliado a Starlink ni a SpaceX más allá de su programa de referidos.",
};

const en: StarlinkT = {
  seoTitle: "Starlink referral link from a rally team",
  seoDescription: "Sign up for Starlink through our referral link. The reward and its terms depend on your country. We run a Starlink Mini on the roof of a 1989 rally Pajero.",
  crumb: "Starlink",
  title: "Starlink, with our referral.",
  lead: "Sign up through our referral link. Whether you get a reward, and how much, depends on your country and Starlink's current terms.",
  cta: "Get Starlink with our referral",
  note: "Referral link · updated December 2026",
  howTitle: "How it works",
  steps: [
    { title: "1. Open the link", text: "It takes you to Starlink's official website with our referral already applied. There's no code to copy." },
    { title: "2. Pick your kit and plan", text: "Residential or Roam, Standard dish or Mini. You pay the same price as going to starlink.com directly." },
    { title: "3. Finish signing up", text: "If Starlink runs a referral reward in your country, it applies once its conditions are met. Check the terms on Starlink's site before you pay." },
  ],
  roofTitle: "It lives on the roof of a rally car",
  roofText: "We're not recommending it from a sofa. Our Starlink Mini is mounted on a 1989 Mitsubishi Pajero MK1 that races in cross-country rallies. It keeps us online on the stages for the regularity GPS, for uploading video and for live streaming.",
  videoTitle: "Installing Starlink Mini on the Pajero",
  guidesTitle: "Starlink guides we've tested ourselves",
  guidesLead: "Starlink Mini on the roof of a rally 4x4 and Starlink Standard on the roof at home. Installation, power draw, plans and real-world speed.",
  faqTitle: "Frequently asked questions",
  faqs: [
    { q: "How much is the Starlink referral reward?", a: "It depends on your country and changes every few weeks, so we don't quote a figure here. Starlink's own website shows the referral terms that apply to you before you pay." },
    { q: "Is it a discount code?", a: "No code to type. The referral is built into the link: just open Starlink from it and finish signing up on the official website." },
    { q: "Do I pay more if I use the link?", a: "No. You pay the same as going straight to starlink.com. We also get a reward from Starlink for recommending it, which helps fund our Road to Dakar project." },
    { q: "Does Starlink Mini work in a moving car?", a: "We use it on the Pajero's roof. The video on this page shows the installation and a real test on the move, with what works and what doesn't." },
    { q: "Where do you mount it on a 4x4?", a: "Wherever it has a clear view of the sky and can be sealed properly. On our Pajero it sits on the front of the roof, because the back has a sunroof." },
  ],
  disclosure: "Disclosure: this is Andrés Cubero Moreno's referral link. If you sign up through it, Starlink gives us a reward at no extra cost to you. Amounts and conditions follow Starlink's current terms in your country. ACM Motorsport is not affiliated with Starlink or SpaceX beyond its referral program.",
};

const pt: StarlinkT = {
  seoTitle: "Starlink com link de referência de uma equipa de rali",
  seoDescription: "Regista-te na Starlink com o nosso link de referência. Recompensa e condições dependem do teu país. Levamos um Starlink Mini no tejadilho de um Pajero de rali.",
  crumb: "Starlink",
  title: "Starlink, com a nossa referência.",
  lead: "Regista-te com o nosso link de referência. Se há recompensa, e de quanto, depende do teu país e dos termos atuais da Starlink.",
  cta: "Obter Starlink com a nossa referência",
  note: "Link de referência · atualizado em dezembro de 2026",
  howTitle: "Como funciona",
  steps: [
    { title: "1. Entra pelo link", text: "Leva-te ao site oficial da Starlink com a nossa referência já aplicada. Não tens de copiar nenhum código." },
    { title: "2. Escolhe o kit e o plano", text: "Residencial ou itinerante, antena Standard ou Mini. Pagas o mesmo que entrando diretamente em starlink.com." },
    { title: "3. Conclui o registo", text: "Se a Starlink tiver recompensa por referência no teu país, aplica-se quando se cumprirem as condições. Consulta os termos no site da Starlink antes de pagar." },
  ],
  roofTitle: "Vai no tejadilho de um carro de rali",
  roofText: "Não o recomendamos do sofá. O nosso Starlink Mini está montado num Mitsubishi Pajero MK1 de 1989 que corre em ralis todo-o-terreno. Dá-nos ligação em prova para o GPS de regularidade, para enviar vídeo e para emitir em direto.",
  videoTitle: "Instalação do Starlink Mini no Pajero",
  guidesTitle: "Guias de Starlink testados por nós",
  guidesLead: "Starlink Mini no tejadilho de um 4x4 de rali e Starlink Standard no telhado de casa. Instalação, consumo, planos e velocidade real.",
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "De quanto é a recompensa por referência da Starlink?", a: "Depende do teu país e muda a cada poucas semanas, por isso não pomos um valor aqui. O próprio site da Starlink mostra-te as condições de referência que se aplicam a ti antes de pagares." },
    { q: "É um código de desconto?", a: "Não é preciso escrever nenhum código. A referência vai dentro do link: basta entrar por ele e concluir o registo no site oficial da Starlink." },
    { q: "Pago mais por usar o link?", a: "Não. Pagas o mesmo que entrando diretamente em starlink.com. Nós também recebemos uma recompensa da Starlink por o recomendar, e isso ajuda a financiar o projeto Objetivo Dakar." },
    { q: "O Starlink Mini funciona num carro em andamento?", a: "Usamo-lo no tejadilho do Pajero. No vídeo desta página tens a instalação e um teste real em andamento, com o que funciona e o que não funciona." },
    { q: "Onde se monta num todo-o-terreno?", a: "Onde veja o céu sem obstáculos e se possa vedar bem. No nosso Pajero vai na parte da frente do tejadilho, porque atrás tem teto de abrir." },
  ],
  disclosure: "Transparência: este é um link de referência de Andrés Cubero Moreno. Se te registares através dele, a Starlink dá-nos uma recompensa sem custo extra para ti. Valores e condições segundo os termos em vigor da Starlink no teu país. A ACM Motorsport não está afiliada à Starlink nem à SpaceX para além do seu programa de referências.",
};

const fr: StarlinkT = {
  seoTitle: "Starlink : lien de parrainage d'une équipe de rallye",
  seoDescription: "Abonne-toi à Starlink avec notre lien de parrainage. Récompense et conditions selon ton pays. Notre Starlink Mini roule sur le toit d'un Pajero de rallye.",
  crumb: "Starlink",
  title: "Starlink, avec notre parrainage.",
  lead: "Abonne-toi via notre lien de parrainage. Qu'il y ait une récompense, et son montant, dépend de ton pays et des conditions actuelles de Starlink.",
  cta: "Obtenir Starlink avec notre parrainage",
  note: "Lien de parrainage · mis à jour en décembre 2026",
  howTitle: "Comment ça marche",
  steps: [
    { title: "1. Passe par le lien", text: "Il t'emmène sur le site officiel de Starlink avec notre parrainage déjà appliqué. Aucun code à copier." },
    { title: "2. Choisis kit et forfait", text: "Résidentiel ou itinérant, antenne Standard ou Mini. Tu paies le même prix qu'en allant directement sur starlink.com." },
    { title: "3. Termine l'inscription", text: "Si Starlink propose une récompense de parrainage dans ton pays, elle s'applique une fois ses conditions remplies. Vérifie les conditions sur le site de Starlink avant de payer." },
  ],
  roofTitle: "Elle vit sur le toit d'une voiture de rallye",
  roofText: "On ne te la conseille pas depuis le canapé. Notre Starlink Mini est montée sur un Mitsubishi Pajero MK1 de 1989 qui court en rallye tout-terrain. Elle nous garde connectés en spéciale pour le GPS de régularité, pour envoyer des vidéos et pour diffuser en direct.",
  videoTitle: "Installation de Starlink Mini sur le Pajero",
  guidesTitle: "Guides Starlink testés par nous",
  guidesLead: "Starlink Mini sur le toit d'un 4x4 de rallye et Starlink Standard sur le toit de la maison. Installation, consommation, forfaits et débit réel.",
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "Combien rapporte le parrainage Starlink ?", a: "Ça dépend de ton pays et ça change toutes les quelques semaines, donc on n'affiche pas de montant ici. Le site de Starlink te montre les conditions de parrainage qui s'appliquent à toi avant de payer." },
    { q: "C'est un code promo ?", a: "Aucun code à taper. Le parrainage est intégré au lien : il suffit d'ouvrir Starlink depuis celui-ci et de terminer l'inscription sur le site officiel." },
    { q: "Je paie plus cher avec le lien ?", a: "Non. Tu paies la même chose qu'en allant directement sur starlink.com. Nous recevons aussi une récompense de Starlink pour la recommandation, ce qui aide à financer notre projet Objectif Dakar." },
    { q: "Starlink Mini fonctionne-t-elle en roulant ?", a: "On l'utilise sur le toit du Pajero. La vidéo de cette page montre l'installation et un vrai test en roulant, avec ce qui marche et ce qui ne marche pas." },
    { q: "Où la monter sur un 4x4 ?", a: "Là où elle voit le ciel sans obstacle et où l'on peut bien l'étanchéifier. Sur notre Pajero, elle est à l'avant du toit, car l'arrière a un toit ouvrant." },
  ],
  disclosure: "Transparence : ceci est un lien de parrainage d'Andrés Cubero Moreno. Si tu t'abonnes par ce lien, Starlink nous verse une récompense sans surcoût pour toi. Montants et conditions selon les conditions en vigueur de Starlink dans ton pays. ACM Motorsport n'est pas affilié à Starlink ni à SpaceX au-delà de leur programme de parrainage.",
};

const it: StarlinkT = {
  seoTitle: "Starlink: link referral di una squadra di rally",
  seoDescription: "Abbonati a Starlink con il nostro link referral. Premio e condizioni dipendono dal paese. Il nostro Starlink Mini viaggia sul tetto di un Pajero da rally.",
  crumb: "Starlink",
  title: "Starlink, con il nostro referral.",
  lead: "Abbonati tramite il nostro link referral. Se c'è un premio, e di quanto, dipende dal tuo paese e dalle condizioni attuali di Starlink.",
  cta: "Prendi Starlink con il nostro referral",
  note: "Link referral · aggiornato a dicembre 2026",
  howTitle: "Come funziona",
  steps: [
    { title: "1. Entra dal link", text: "Ti porta sul sito ufficiale di Starlink con il nostro referral già applicato. Nessun codice da copiare." },
    { title: "2. Scegli kit e piano", text: "Residenziale o in viaggio, antenna Standard o Mini. Paghi lo stesso prezzo che entrando direttamente su starlink.com." },
    { title: "3. Completa l'iscrizione", text: "Se Starlink prevede un premio referral nel tuo paese, si applica quando ne soddisfi le condizioni. Controlla i termini sul sito di Starlink prima di pagare." },
  ],
  roofTitle: "Sta sul tetto di un'auto da rally",
  roofText: "Non te lo consigliamo dal divano. Il nostro Starlink Mini è montato su un Mitsubishi Pajero MK1 del 1989 che corre nei rally fuoristrada. Ci tiene connessi in prova per il GPS di regolarità, per caricare video e per le dirette.",
  videoTitle: "Installazione di Starlink Mini sul Pajero",
  guidesTitle: "Guide Starlink provate da noi",
  guidesLead: "Starlink Mini sul tetto di un 4x4 da rally e Starlink Standard sul tetto di casa. Installazione, consumi, piani e velocità reale.",
  faqTitle: "Domande frequenti",
  faqs: [
    { q: "Quanto vale il referral di Starlink?", a: "Dipende dal tuo paese e cambia ogni poche settimane, quindi qui non indichiamo una cifra. Il sito di Starlink ti mostra le condizioni referral valide per te prima di pagare." },
    { q: "È un codice sconto?", a: "Non serve scrivere nessun codice. Il referral è dentro il link: basta aprire Starlink da lì e completare l'iscrizione sul sito ufficiale." },
    { q: "Pago di più usando il link?", a: "No. Paghi lo stesso che entrando direttamente su starlink.com. Anche noi riceviamo un premio da Starlink per averlo consigliato, e questo aiuta a finanziare il progetto Obiettivo Dakar." },
    { q: "Starlink Mini funziona in un'auto in movimento?", a: "Lo usiamo sul tetto del Pajero. Nel video di questa pagina trovi l'installazione e un test reale in marcia, con ciò che funziona e ciò che no." },
    { q: "Dove si monta su un fuoristrada?", a: "Dove vede il cielo senza ostacoli e si può sigillare bene. Sul nostro Pajero è nella parte anteriore del tetto, perché dietro c'è il tetto apribile." },
  ],
  disclosure: "Trasparenza: questo è un link referral di Andrés Cubero Moreno. Se ti abboni tramite questo link, Starlink ci dà un premio senza costi extra per te. Importi e condizioni secondo i termini in vigore di Starlink nel tuo paese. ACM Motorsport non è affiliata a Starlink né a SpaceX oltre al loro programma referral.",
};

const de: StarlinkT = {
  seoTitle: "Starlink-Empfehlungslink von einem Rallye-Team",
  seoDescription: "Melde dich über unseren Empfehlungslink bei Starlink an. Prämie und Bedingungen je nach Land. Unser Starlink Mini fährt auf dem Dach eines Rallye-Pajero.",
  crumb: "Starlink",
  title: "Starlink, mit unserer Empfehlung.",
  lead: "Melde dich über unseren Empfehlungslink an. Ob es eine Prämie gibt und wie hoch sie ist, hängt von deinem Land und den aktuellen Bedingungen von Starlink ab.",
  cta: "Starlink mit unserer Empfehlung holen",
  note: "Empfehlungslink · aktualisiert im Dezember 2026",
  howTitle: "So funktioniert's",
  steps: [
    { title: "1. Über den Link einsteigen", text: "Er führt dich auf die offizielle Starlink-Website, unsere Empfehlung ist schon hinterlegt. Kein Code zum Abtippen." },
    { title: "2. Kit und Tarif wählen", text: "Privat oder Roam, Standard-Antenne oder Mini. Du zahlst denselben Preis wie direkt auf starlink.com." },
    { title: "3. Anmeldung abschließen", text: "Wenn Starlink in deinem Land eine Empfehlungsprämie anbietet, gilt sie, sobald die Bedingungen erfüllt sind. Prüfe die Bedingungen vor dem Bezahlen auf der Starlink-Website." },
  ],
  roofTitle: "Sie sitzt auf dem Dach eines Rallye-Autos",
  roofText: "Wir empfehlen sie nicht vom Sofa aus. Unser Starlink Mini ist auf einem Mitsubishi Pajero MK1 von 1989 montiert, der Cross-Country-Rallyes fährt. Er hält uns auf den Etappen online: für das Gleichmäßigkeits-GPS, zum Hochladen von Videos und für Livestreams.",
  videoTitle: "Starlink Mini auf dem Pajero montieren",
  guidesTitle: "Starlink-Ratgeber, selbst getestet",
  guidesLead: "Starlink Mini auf dem Dach eines Rallye-4x4 und Starlink Standard auf dem Hausdach. Montage, Verbrauch, Tarife und echte Geschwindigkeit.",
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Wie hoch ist die Starlink-Empfehlungsprämie?", a: "Das hängt von deinem Land ab und ändert sich alle paar Wochen, deshalb nennen wir hier keinen Betrag. Die Starlink-Website zeigt dir vor dem Bezahlen, welche Empfehlungsbedingungen für dich gelten." },
    { q: "Ist das ein Rabattcode?", a: "Du musst keinen Code eingeben. Die Empfehlung steckt im Link: einfach darüber Starlink öffnen und die Anmeldung auf der offiziellen Website abschließen." },
    { q: "Zahle ich mit dem Link mehr?", a: "Nein. Du zahlst dasselbe wie direkt auf starlink.com. Wir bekommen von Starlink ebenfalls eine Prämie für die Empfehlung, und das hilft, unser Projekt „Ziel Dakar“ zu finanzieren." },
    { q: "Funktioniert Starlink Mini während der Fahrt?", a: "Wir nutzen ihn auf dem Dach des Pajero. Im Video auf dieser Seite siehst du die Montage und einen echten Test während der Fahrt, mit allem, was klappt und was nicht." },
    { q: "Wo montiert man ihn an einem Geländewagen?", a: "Dort, wo er freie Sicht zum Himmel hat und sich gut abdichten lässt. An unserem Pajero sitzt er vorne auf dem Dach, weil hinten ein Schiebedach ist." },
  ],
  disclosure: "Transparenz: Das ist ein Empfehlungslink von Andrés Cubero Moreno. Wenn du dich darüber anmeldest, erhalten wir von Starlink eine Prämie, ohne Mehrkosten für dich. Beträge und Bedingungen nach den aktuellen Starlink-Bedingungen in deinem Land. ACM Motorsport ist mit Starlink oder SpaceX nicht verbunden, abgesehen von deren Empfehlungsprogramm.",
};

const dict: Record<Locale, StarlinkT> = { es, en, pt, fr, it, de };

export function starlinkT(locale: Locale): StarlinkT {
  return dict[locale];
}
