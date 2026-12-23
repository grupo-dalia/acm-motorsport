"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { activeCampaign, activeShippingPromo, christmas, giftCardPath, isLastMinute, reyesDaysLeft } from "@/content/pricing";
import { cn } from "@/lib/utils";

type Strip = { kicker: string; text: string; cta: string; href: string } | null;

/** Qué toca decir hoy (fecha real del visitante, no la del build). Solo España: Reyes es cosa nuestra. */
function stripFor(now = new Date()): Strip {
  const free = activeShippingPromo(now) ? " Envío gratis." : "";
  if (now > new Date(christmas.orderBy) && now <= new Date(christmas.reyesBy)) {
    const d = reyesDaysLeft(now);
    const kicker = d === 1 ? "Reyes · último día" : `Reyes · quedan ${d} días`;
    return { kicker, text: `¿Te falta un regalo para alguien del motor? Pide antes del 16 de diciembre y llega para Reyes.${free}`, cta: "Ver regalos", href: "/navidad" };
  }
  if (isLastMinute(now)) {
    return { kicker: "Regalo de última hora", text: `¿Ya no llega para Reyes? Pide la camiseta e imprime nuestra tarjeta regalo para el día 6.${free}`, cta: "Hacer la tarjeta", href: giftCardPath };
  }
  const c = activeCampaign(now);
  if (c) return { kicker: c.cardPill ?? c.label, text: c.banner, cta: "Ver la tienda", href: "/tienda" };
  return null;
}

const noSubscribe = () => () => {};
// Se compara por texto para que useSyncExternalStore no vea un objeto nuevo en cada render.
const snapshot = () => JSON.stringify(stripFor());
const serverSnapshot = () => "null";

/** Franja de campaña (Reyes, última hora o rebaja activa) al principio de las guías en español. Fuera de fechas no pinta nada. */
export function ReyesStrip({ className }: { className?: string }) {
  const s = JSON.parse(useSyncExternalStore(noSubscribe, snapshot, serverSnapshot)) as Strip;
  if (!s) return null;
  return (
    <Link href={s.href} className={cn("group flex flex-col gap-3 rounded-[8px] bg-midnight p-5 text-paper sm:flex-row sm:items-center sm:gap-6 sm:p-6", className)}>
      <span className="shrink-0 self-start bg-racing px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] [clip-path:polygon(8px_0,100%_0,calc(100%-8px)_100%,0_100%)] sm:self-center">{s.kicker}</span>
      <span className="flex-1 text-base leading-snug opacity-90">{s.text}</span>
      <span className="shrink-0 font-semibold underline decoration-paper/40 underline-offset-4 group-hover:decoration-paper">{s.cta} →</span>
    </Link>
  );
}
