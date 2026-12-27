import type { Locale } from "./config";

/**
 * Formulario del club (pie de todas las páginas). Antes salía en español en los seis idiomas.
 * El correo de confirmación y la política de privacidad solo existen en español: fuera se avisa.
 * Nunca poner aquí el código de descuento.
 */
export type NewsletterCode = "in" | "already" | "confirm" | "invalid" | "error";
export type NewsletterT = {
  email: string;
  placeholder: string;
  sending: string;
  cta: string;
  consentBefore: string;
  privacy: string;
  consentAfter: string;
  msg: Record<NewsletterCode, string>;
};

const es: NewsletterT = {
  email: "Correo electrónico",
  placeholder: "Tu correo",
  sending: "Enviando…",
  cta: "Suscribirme",
  consentBefore: "Acepto la ",
  privacy: "política de privacidad",
  consentAfter: ". Puedes darte de baja cuando quieras.",
  msg: {
    in: "¡Dentro! Te escribiremos cuando haya algo que contar.",
    already: "Ya estabas dentro. ¡Gracias!",
    confirm: "¡Casi! Mira tu correo: confirma y te llega el código del 10 %.",
    invalid: "Revisa el email y acepta la política de privacidad.",
    error: "No se ha podido enviar. Inténtalo de nuevo.",
  },
};

const en: NewsletterT = {
  email: "Email address",
  placeholder: "Your email",
  sending: "Sending…",
  cta: "Subscribe",
  consentBefore: "I accept the ",
  privacy: "privacy policy (in Spanish)",
  consentAfter: ". You can unsubscribe at any time.",
  msg: {
    in: "You're in! We'll write when there's something to tell.",
    already: "You were already in. Thanks!",
    confirm: "Almost there! Check your inbox and confirm (the email is in Spanish).",
    invalid: "Check your email address and accept the privacy policy.",
    error: "It couldn't be sent. Please try again.",
  },
};

const pt: NewsletterT = {
  email: "Email",
  placeholder: "O teu email",
  sending: "A enviar…",
  cta: "Subscrever",
  consentBefore: "Aceito a ",
  privacy: "política de privacidade (em espanhol)",
  consentAfter: ". Podes cancelar quando quiseres.",
  msg: {
    in: "Já estás dentro! Escrevemos quando houver novidades.",
    already: "Já estavas dentro. Obrigado!",
    confirm: "Quase! Vê o teu email e confirma (a mensagem está em espanhol).",
    invalid: "Revê o email e aceita a política de privacidade.",
    error: "Não foi possível enviar. Tenta outra vez.",
  },
};

const fr: NewsletterT = {
  email: "Adresse e-mail",
  placeholder: "Ton e-mail",
  sending: "Envoi…",
  cta: "M'inscrire",
  consentBefore: "J'accepte la ",
  privacy: "politique de confidentialité (en espagnol)",
  consentAfter: ". Tu peux te désinscrire quand tu veux.",
  msg: {
    in: "C'est fait ! On t'écrira quand il y aura du nouveau.",
    already: "Tu étais déjà inscrit. Merci !",
    confirm: "Presque ! Regarde ta boîte mail et confirme (l'e-mail est en espagnol).",
    invalid: "Vérifie ton e-mail et accepte la politique de confidentialité.",
    error: "L'envoi a échoué. Réessaie.",
  },
};

const it: NewsletterT = {
  email: "Indirizzo email",
  placeholder: "La tua email",
  sending: "Invio…",
  cta: "Iscrivimi",
  consentBefore: "Accetto l'",
  privacy: "informativa sulla privacy (in spagnolo)",
  consentAfter: ". Puoi disiscriverti quando vuoi.",
  msg: {
    in: "Sei dentro! Ti scriveremo quando ci sarà qualcosa da raccontare.",
    already: "Eri già iscritto. Grazie!",
    confirm: "Quasi! Controlla la tua email e conferma (il messaggio è in spagnolo).",
    invalid: "Controlla l'email e accetta l'informativa sulla privacy.",
    error: "Invio non riuscito. Riprova.",
  },
};

const de: NewsletterT = {
  email: "E-Mail-Adresse",
  placeholder: "Deine E-Mail",
  sending: "Wird gesendet…",
  cta: "Abonnieren",
  consentBefore: "Ich akzeptiere die ",
  privacy: "Datenschutzerklärung (auf Spanisch)",
  consentAfter: ". Abmelden geht jederzeit.",
  msg: {
    in: "Du bist dabei! Wir schreiben, wenn es etwas zu erzählen gibt.",
    already: "Du warst schon dabei. Danke!",
    confirm: "Fast geschafft! Schau in dein Postfach und bestätige (die E-Mail ist auf Spanisch).",
    invalid: "Prüf deine E-Mail-Adresse und akzeptiere die Datenschutzerklärung.",
    error: "Senden hat nicht geklappt. Versuch es noch einmal.",
  },
};

const dict: Record<Locale, NewsletterT> = { es, en, pt, fr, it, de };

export function newsletterT(locale: Locale): NewsletterT {
  return dict[locale] ?? dict.en;
}
