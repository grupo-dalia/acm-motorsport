import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site";

/**
 * Correos transaccionales con Resend (API HTTP, sin dependencias).
 * Sin EMAIL_PROVIDER_API_KEY no se envía nada y la web sigue funcionando.
 */
const FROM = process.env.EMAIL_FROM || `ACM Motorsport <${site.email}>`;
/** Buzón del equipo: hola@ se reenvía al Gmail de Andrés. */
export const TEAM_INBOX = site.email;

export function emailConfigured() {
  return Boolean(process.env.EMAIL_PROVIDER_API_KEY);
}

export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  const key = process.env.EMAIL_PROVIDER_API_KEY;
  if (!key) return { ok: false as const, skipped: true as const };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [msg.to], subject: msg.subject, html: msg.html, text: msg.text, reply_to: msg.replyTo }),
    });
    if (!res.ok) {
      console.error("[email]", res.status, (await res.text()).slice(0, 300));
      return { ok: false as const };
    }
    return { ok: true as const };
  } catch (e) {
    console.error("[email]", e);
    return { ok: false as const };
  }
}

/**
 * Envío de campaña en lotes de hasta 100 (API batch de Resend).
 * `idempotencyKey` evita duplicados si se pulsa dos veces: Resend ignora un lote repetido durante 24 h.
 */
export async function sendBatch(msgs: { to: string; subject: string; html: string; text: string; unsubscribe: string }[], idempotencyKey: string) {
  const key = process.env.EMAIL_PROVIDER_API_KEY;
  if (!key) return { ok: false as const, sent: 0, error: "Falta EMAIL_PROVIDER_API_KEY" };
  let sent = 0;
  for (let i = 0; i < msgs.length; i += 100) {
    const chunk = msgs.slice(i, i + 100);
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `${idempotencyKey}-${i / 100}` },
      body: JSON.stringify(
        chunk.map((m) => ({
          from: FROM,
          to: [m.to],
          reply_to: TEAM_INBOX,
          subject: m.subject,
          html: m.html,
          text: m.text,
          headers: { "List-Unsubscribe": `<${m.unsubscribe}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
        })),
      ),
    });
    if (!res.ok) {
      const error = (await res.text()).slice(0, 300);
      console.error("[email batch]", res.status, error);
      return { ok: false as const, sent, error };
    }
    sent += chunk.length;
  }
  return { ok: true as const, sent };
}

// ───────── Plantilla ─────────

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** HTML sencillo y robusto (tablas e estilos en línea) con la identidad de ACM. */
export function layout({ title, intro, body = "", cta, foot }: { title: string; intro: string; body?: string; cta?: { href: string; label: string }; foot?: string }) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#f6f4ef;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#141618">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f4ef;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:8px;overflow:hidden">
<tr><td style="background:#102745;padding:22px 28px;color:#ffffff;font-weight:700;font-size:18px"><img src="${absoluteUrl("/brand/aspa-rojo-204.png")}" width="68" height="48" alt="ACM Motorsport" style="display:block;border:0"></td></tr>
<tr><td style="padding:32px 28px 8px"><h1 style="margin:0 0 12px;font-size:24px;line-height:1.2">${esc(title)}</h1><p style="margin:0;font-size:16px;line-height:1.6;color:#565a60">${esc(intro)}</p></td></tr>
${body ? `<tr><td style="padding:16px 28px 0;font-size:15px;line-height:1.6">${body}</td></tr>` : ""}
${cta ? `<tr><td style="padding:24px 28px 8px"><a href="${cta.href}" style="display:inline-block;background:#d1281f;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 22px;border-radius:4px">${esc(cta.label)}</a></td></tr>` : ""}
<tr><td style="padding:28px;font-size:12px;line-height:1.5;color:#9299a7">${foot ? `${foot}<br>` : ""}ACM Motorsport · <a href="${absoluteUrl("/")}" style="color:#9299a7">acmmotorsport.com</a></td></tr>
</table></td></tr></table></body></html>`;
}

export const html = { esc };

// ───────── Tokens firmados para la newsletter (sin tabla extra) ─────────

function secret() {
  return process.env.NEWSLETTER_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
}

export function newsletterToken(email: string, purpose: "confirm" | "unsubscribe") {
  return createHmac("sha256", secret()).update(`${purpose}:${email.toLowerCase()}`).digest("base64url").slice(0, 32);
}

export function verifyNewsletterToken(email: string, purpose: "confirm" | "unsubscribe", token: string) {
  if (!secret() || !token) return false;
  const a = Buffer.from(newsletterToken(email, purpose));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function newsletterLink(email: string, purpose: "confirm" | "unsubscribe") {
  const q = new URLSearchParams({ e: email.toLowerCase(), t: newsletterToken(email, purpose) });
  return absoluteUrl(`/api/newsletter/${purpose === "confirm" ? "confirmar" : "baja"}?${q}`);
}
