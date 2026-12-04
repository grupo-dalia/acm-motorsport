"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type Door = {
  day: number;
  kind: "producto" | "curiosidad" | "regalo";
  title: string;
  text: string;
  href?: string;
  cta?: string;
  image?: string;
};

const KEY = "acm.adviento.2026";

/** Día de diciembre en Madrid (0 si aún no es diciembre, 25 si ya pasó Nochebuena). */
function madridDay(now = new Date()) {
  const parts = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const y = get("year");
  const m = get("month");
  const d = get("day");
  if (y > 2026 || (y === 2026 && m === 12 && d > 24)) return 25;
  return y === 2026 && m === 12 ? d : 0;
}

/**
 * Calendario de Adviento: 24 casillas, se abren las de hoy y anteriores.
 * Lo abierto se recuerda en este navegador (si el navegador lo permite).
 */
export function AdventCalendar({ doors }: { doors: Door[] }) {
  const [today, setToday] = useState(0);
  const [opened, setOpened] = useState<number[]>([]);
  const [active, setActive] = useState<Door | null>(null);
  const [nope, setNope] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- depende de la fecha y del almacenamiento del navegador
    setToday(madridDay());
    try {
      setOpened(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {
      /* sin almacenamiento: se abren igual, solo no se recuerdan */
    }
  }, []);

  const open = (d: Door) => {
    if (d.day > today) {
      setNope(d.day);
      setTimeout(() => setNope((n) => (n === d.day ? null : n)), 1600);
      return;
    }
    setActive(d);
    if (!opened.includes(d.day)) {
      const next = [...opened, d.day];
      setOpened(next);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* nada */
      }
    }
  };

  return (
    <div>
      <ol className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3">
        {doors.map((d) => {
          const isOpen = opened.includes(d.day);
          const locked = d.day > today;
          const isToday = d.day === today;
          return (
            <li key={d.day} className="[perspective:600px]">
              <button
                type="button"
                onClick={() => open(d)}
                aria-label={locked ? `Día ${d.day}: aún cerrado` : `Abrir el día ${d.day}`}
                className={`group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[6px] border text-left transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7c600] ${
                  isOpen ? "border-paper/20 bg-paper/10" : isToday ? "border-[#f7c600] bg-racing shadow-[0_0_0_3px_rgba(247,198,0,0.25)]" : "border-paper/15 bg-[#132e86]"
                } ${locked ? "opacity-70" : ""}`}
              >
                <span
                  className={`font-[family-name:var(--font-barlow-c,inherit)] text-3xl font-black italic leading-none sm:text-4xl ${isOpen ? "text-paper/40" : "text-paper"}`}
                  style={{ fontStyle: "italic" }}
                >
                  {d.day}
                </span>
                {isOpen && <span className="absolute bottom-1.5 left-0 right-0 text-center text-[10px] uppercase tracking-[0.14em] text-paper/60">abierta</span>}
                {isToday && !isOpen && <span className="absolute bottom-1.5 left-0 right-0 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f7c600]">hoy</span>}
                {nope === d.day && (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/90 p-1 text-center text-[11px] leading-tight text-paper">Paciencia, que no es Reyes</span>
                )}
              </button>
            </li>
          );
        })}
      </ol>

      {active && (
        <div role="dialog" aria-modal="true" aria-label={`Día ${active.day}`} className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/70 p-4 sm:items-center" onClick={() => setActive(null)}>
          <div className="relative w-full max-w-md animate-[advent-pop_.35s_ease-out] rounded-[10px] bg-paper p-6 text-ink shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setActive(null)} className="absolute right-3 top-2 text-2xl leading-none text-slate hover:text-ink" aria-label="Cerrar">×</button>
            <p className="t-small uppercase tracking-[0.14em] text-racing">Día {active.day} · {active.kind === "producto" ? "Idea de regalo" : active.kind === "curiosidad" ? "Curiosidad" : "Regalo"}</p>
            {active.image && (
              <div className="relative mt-4 aspect-square w-full overflow-hidden rounded-[6px] bg-mist">
                <Image src={active.image} alt={active.title} fill sizes="400px" className="object-contain" />
              </div>
            )}
            <p className="t-title mt-4">{active.title}</p>
            <p className="mt-2 text-slate">{active.text}</p>
            {active.href && (
              <Link href={active.href} onClick={() => setActive(null)} className="mt-5 inline-flex h-11 items-center rounded-[var(--radius-btn)] bg-racing px-5 font-medium text-paper no-underline hover:bg-racing-dark">
                {active.cta ?? "Ver"}
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
