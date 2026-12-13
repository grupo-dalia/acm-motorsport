import type { Locale } from "./config";

/** Textos del aviso de cookies en los 6 idiomas. La política de cookies (/legal/cookies) de momento solo está en español. */
export type CookieTexts = {
  title: string;
  shortLead: string;
  short: string;
  moreInfo: string;
  long: string;
  policy: string;
  prefs: string;
  technical: string;
  analytics: string;
  marketing: string;
  save: string;
  configure: string;
  reject: string;
  accept: string;
  prefsButton: string;
};

const texts: Record<Locale, CookieTexts> = {
  es: {
    title: "Cookies",
    shortLead: "Cookies:",
    short: "técnicas para que la web funcione y, si aceptas, analíticas y de marketing para medir los anuncios. Nada se activa hasta que decidas.",
    moreInfo: "Más info",
    long: "Usamos cookies técnicas para que la web funcione (carrito, preferencias). Con tu permiso, también analíticas para saber qué contenido funciona y de marketing para medir nuestros anuncios. Nada se activa hasta que decidas.",
    policy: "Política de cookies",
    prefs: "Preferencias",
    technical: "Técnicas (necesarias)",
    analytics: "Analítica (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Guardar preferencias",
    configure: "Configurar",
    reject: "Rechazar",
    accept: "Aceptar",
    prefsButton: "Preferencias de cookies",
  },
  en: {
    title: "Cookies",
    shortLead: "Cookies:",
    short: "technical ones so the site works and, if you accept, analytics and marketing ones to measure our ads. Nothing is switched on until you decide.",
    moreInfo: "More info",
    long: "We use technical cookies so the site works (cart, preferences). With your permission, we also use analytics cookies to see which content works and marketing cookies to measure our ads. Nothing is switched on until you decide.",
    policy: "Cookie policy (in Spanish)",
    prefs: "Preferences",
    technical: "Technical (required)",
    analytics: "Analytics (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Save preferences",
    configure: "Settings",
    reject: "Reject",
    accept: "Accept",
    prefsButton: "Cookie preferences",
  },
  pt: {
    title: "Cookies",
    shortLead: "Cookies:",
    short: "técnicos para o site funcionar e, se aceitares, de análise e de marketing para medir os anúncios. Nada é ativado até decidires.",
    moreInfo: "Mais info",
    long: "Usamos cookies técnicos para o site funcionar (carrinho, preferências). Com a tua autorização, também de análise para saber que conteúdo funciona e de marketing para medir os nossos anúncios. Nada é ativado até decidires.",
    policy: "Política de cookies (em espanhol)",
    prefs: "Preferências",
    technical: "Técnicos (necessários)",
    analytics: "Análise (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Guardar preferências",
    configure: "Configurar",
    reject: "Recusar",
    accept: "Aceitar",
    prefsButton: "Preferências de cookies",
  },
  fr: {
    title: "Cookies",
    shortLead: "Cookies :",
    short: "techniques pour que le site fonctionne et, si vous acceptez, de mesure d'audience et marketing pour mesurer nos publicités. Rien n'est activé avant votre choix.",
    moreInfo: "En savoir plus",
    long: "Nous utilisons des cookies techniques pour que le site fonctionne (panier, préférences). Avec votre accord, aussi des cookies de mesure d'audience pour savoir quel contenu fonctionne et des cookies marketing pour mesurer nos publicités. Rien n'est activé avant votre choix.",
    policy: "Politique de cookies (en espagnol)",
    prefs: "Préférences",
    technical: "Techniques (nécessaires)",
    analytics: "Mesure d'audience (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Enregistrer mes choix",
    configure: "Personnaliser",
    reject: "Refuser",
    accept: "Accepter",
    prefsButton: "Préférences de cookies",
  },
  it: {
    title: "Cookie",
    shortLead: "Cookie:",
    short: "tecnici per far funzionare il sito e, se accetti, di analisi e di marketing per misurare le pubblicità. Nulla si attiva finché non decidi.",
    moreInfo: "Più info",
    long: "Usiamo cookie tecnici per far funzionare il sito (carrello, preferenze). Con il tuo consenso, anche cookie di analisi per capire quali contenuti funzionano e di marketing per misurare le nostre pubblicità. Nulla si attiva finché non decidi.",
    policy: "Cookie policy (in spagnolo)",
    prefs: "Preferenze",
    technical: "Tecnici (necessari)",
    analytics: "Analisi (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Salva preferenze",
    configure: "Personalizza",
    reject: "Rifiuta",
    accept: "Accetta",
    prefsButton: "Preferenze cookie",
  },
  de: {
    title: "Cookies",
    shortLead: "Cookies:",
    short: "technisch notwendige, damit die Seite funktioniert, und – wenn du zustimmst – Analyse- und Marketing-Cookies, um unsere Werbung zu messen. Nichts wird aktiviert, bevor du entscheidest.",
    moreInfo: "Mehr Infos",
    long: "Wir verwenden technisch notwendige Cookies, damit die Seite funktioniert (Warenkorb, Einstellungen). Mit deiner Zustimmung auch Analyse-Cookies, um zu sehen, welche Inhalte ankommen, und Marketing-Cookies, um unsere Werbung zu messen. Nichts wird aktiviert, bevor du entscheidest.",
    policy: "Cookie-Richtlinie (auf Spanisch)",
    prefs: "Einstellungen",
    technical: "Notwendig (immer aktiv)",
    analytics: "Analyse (Google Analytics 4)",
    marketing: "Marketing (Meta Pixel)",
    save: "Auswahl speichern",
    configure: "Einstellungen",
    reject: "Ablehnen",
    accept: "Akzeptieren",
    prefsButton: "Cookie-Einstellungen",
  },
};

export function cookieT(locale: Locale): CookieTexts {
  return texts[locale];
}
