import { NextResponse, after } from "next/server";
import { z } from "zod";
import { createRequest } from "@/integrations/sponsorship";
import { TEAM_INBOX, html, layout, sendEmail } from "@/lib/email";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { absoluteUrl } from "@/lib/site";
import { formatPrice } from "@/lib/format";

/** Solicitud comercial (paquetes con logo, patrocinio técnico, de una carrera o a medida). Entra en el CRM del panel. */
const schema = z.object({
  packageId: z.string().max(40).nullable(),
  kind: z.enum(["package", "technical", "race", "event", "custom"]),
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).nullable(),
  email: z.string().trim().toLowerCase().email().max(200),
  phone: z.string().trim().max(40).nullable(),
  country: z.string().trim().max(2).nullable(),
  budgetCents: z.number().int().min(0).max(100_000_000).nullable(),
  message: z.string().trim().min(10).max(3000),
  consent: z.literal(true),
  lang: z.enum(["es", "en"]),
  source: z.record(z.string(), z.string().max(200)).optional(),
});

export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, "sp-request"), 3).ok) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 422 });
  const d = parsed.data;
  const ok = await createRequest({ ...d, country: d.country?.toUpperCase() ?? null });
  after(() =>
    sendEmail({
      to: TEAM_INBOX,
      replyTo: d.email,
      subject: `Solicitud de patrocinio · ${d.company ?? d.name}${d.packageId ? ` · ${d.packageId}` : ` · ${d.kind}`}`,
      html: layout({
        title: "Nueva solicitud de patrocinio",
        intro: `${html.esc(d.name)}${d.company ? ` · ${html.esc(d.company)}` : ""} · ${html.esc(d.email)}${d.phone ? ` · ${html.esc(d.phone)}` : ""}`,
        body: `<p style="margin:0 0 8px">Interés: <strong>${html.esc(d.packageId ?? d.kind)}</strong>${d.budgetCents ? ` · Presupuesto: ${formatPrice(d.budgetCents)}` : ""}</p><p style="white-space:pre-line;margin:0">${html.esc(d.message)}</p>`,
        cta: { href: absoluteUrl("/admin/patrocinio"), label: "Abrir en el panel" },
      }),
      text: `${d.name} · ${d.email}\n${d.message}`,
    }).catch(() => {}),
  );
  return NextResponse.json({ ok });
}
