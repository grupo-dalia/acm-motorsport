import "server-only";
import { after } from "next/server";
import type Stripe from "stripe";
import { markContributionPaid, setContributionStatus, type PaidContribution } from "@/integrations/sponsorship";
import { TEAM_INBOX, html, layout, sendEmail } from "@/lib/email";
import { formatPrice } from "@/lib/format";
import { absoluteUrl } from "@/lib/site";

/**
 * Eventos de Stripe del patrocinio. Devuelve true si el evento era de patrocinio (ya gestionado),
 * false si es de la tienda y debe seguir su camino.
 */
export async function handleSponsorshipEvent(event: Stripe.Event): Promise<boolean> {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = event.data.object;
      if (s.metadata?.kind !== "sponsorship") return false;
      if (s.payment_status !== "paid") return true; // pago diferido: llegará async_payment_succeeded
      const ref = s.metadata.contribution ?? s.client_reference_id;
      if (!ref) return true;
      const c = await markContributionPaid(ref, {
        sessionId: s.id,
        paymentIntentId: typeof s.payment_intent === "string" ? s.payment_intent : (s.payment_intent?.id ?? null),
        amountCents: s.amount_total,
      });
      if (c) after(() => notifyPaid(c));
      return true;
    }
    case "checkout.session.async_payment_failed":
    case "checkout.session.expired": {
      const s = event.data.object;
      if (s.metadata?.kind !== "sponsorship") return false;
      const ref = s.metadata.contribution ?? s.client_reference_id;
      if (ref) await setContributionStatus({ reference: ref }, event.type === "checkout.session.expired" ? "cancelled" : "payment_failed");
      return true;
    }
    case "charge.refunded": {
      const ch = event.data.object;
      if (ch.metadata?.kind !== "sponsorship" && !(await isSponsorshipIntent(ch.payment_intent))) return false;
      if (ch.refunded) await setContributionStatus({ paymentIntentId: piId(ch.payment_intent) }, "refunded", "Reembolsado en Stripe");
      return true;
    }
    case "charge.dispute.created": {
      const d = event.data.object;
      if (!(await isSponsorshipIntent(d.payment_intent))) return false;
      await setContributionStatus({ paymentIntentId: piId(d.payment_intent) }, "disputed", `Disputa abierta: ${d.reason}`);
      after(() => sendEmail({ to: TEAM_INBOX, subject: "Disputa en un patrocinio", html: layout({ title: "Disputa abierta", intro: `Motivo: ${html.esc(d.reason)}. Importe: ${formatPrice(d.amount)}. Revísala en Stripe.`, cta: { href: absoluteUrl("/admin/patrocinio"), label: "Ver en el panel" } }), text: "Disputa abierta en un patrocinio." }));
      return true;
    }
    default:
      return false;
  }
}

const piId = (pi: string | Stripe.PaymentIntent | null) => (typeof pi === "string" ? pi : (pi?.id ?? ""));

async function isSponsorshipIntent(pi: string | Stripe.PaymentIntent | null): Promise<boolean> {
  if (!pi) return false;
  if (typeof pi !== "string") return pi.metadata?.kind === "sponsorship";
  const { stripe } = await import("@/integrations/payments/stripe");
  const intent = await stripe().paymentIntents.retrieve(pi);
  return intent.metadata?.kind === "sponsorship";
}

async function notifyPaid(c: PaidContribution) {
  const en = c.lang === "en";
  const first = c.name.split(" ")[0] ?? c.name;
  await sendEmail({
    to: c.email,
    subject: en ? `You're on the team · Objetivo Dakar 2027 (${c.reference})` : `Ya eres del equipo · Objetivo Dakar 2027 (${c.reference})`,
    html: layout({
      title: en ? `Welcome to the team, ${html.esc(first)}` : `Bienvenido al equipo, ${html.esc(first)}`,
      intro: en
        ? `We've received your contribution of ${formatPrice(c.amountCents)}. It goes straight into the 2027 season with our 1989 Mitsubishi Pajero.`
        : `Hemos recibido tu aportación de ${formatPrice(c.amountCents)}. Va directa a la temporada 2027 con nuestro Mitsubishi Pajero de 1989.`,
      body: en
        ? `<p style="margin:0">${c.display === "anonymous" ? "You chose to take part anonymously, so your name won't be published." : "Your name will appear on the supporters wall shortly."}${c.invoiceStatus === "pending" ? " We'll send you the invoice by email." : ""}</p><p style="margin:12px 0 0;color:#565e6e">Reference ${c.reference}. Stripe sends the payment receipt separately.</p>`
        : `<p style="margin:0">${c.display === "anonymous" ? "Has elegido participar de forma anónima, así que tu nombre no se publicará." : "Tu nombre aparecerá en el muro de colaboradores en breve."}${c.invoiceStatus === "pending" ? " Te enviaremos la factura por correo." : ""}</p><p style="margin:12px 0 0;color:#565e6e">Referencia ${c.reference}. El justificante de pago te llega aparte, de Stripe.</p>`,
      cta: { href: absoluteUrl(en ? "/en/sponsorship" : "/patrocinio"), label: en ? "See the project" : "Ver el proyecto" },
      foot: en ? "Questions? Reply to this email." : "¿Dudas? Responde a este correo.",
    }),
    text: en ? `Contribution ${c.reference} received: ${formatPrice(c.amountCents)}.` : `Aportación ${c.reference} recibida: ${formatPrice(c.amountCents)}.`,
    replyTo: TEAM_INBOX,
  });
  await sendEmail({
    to: TEAM_INBOX,
    subject: `${c.mode === "live" ? "" : "[Prueba] "}Patrocinio ${c.reference} · ${formatPrice(c.amountCents)}${c.invoiceStatus === "pending" ? " · FACTURA PENDIENTE" : ""}`,
    html: layout({
      title: `${c.mode === "live" ? "Nueva aportación" : "Aportación de prueba"} ${c.reference}`,
      intro: `${html.esc(c.name)}${c.company ? ` · ${html.esc(c.company)}` : ""} · ${html.esc(c.email)} · ${c.packageId ?? "importe libre"}`,
      body: `<p style="margin:0">${c.invoiceStatus === "pending" ? `Pide factura. NIF/VAT: ${html.esc(c.taxId ?? "—")}` : "No pide factura."}</p>`,
      cta: { href: absoluteUrl("/admin/patrocinio"), label: "Ver en el panel" },
    }),
    text: `Aportación ${c.reference} · ${formatPrice(c.amountCents)}`,
  });
}
