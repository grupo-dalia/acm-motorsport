"use client";

import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { useCallback, useState, useSyncExternalStore, type ReactNode } from "react";
import { intlLocale, type Locale } from "@/i18n/config";
import { fill, type GameT } from "@/i18n/juego";
import { isOpen, madridDate, raceStages, stageById, stageOfDay, type Stage } from "@/domain/juego/stages";
import { cn } from "@/lib/utils";
import { TodayBoard } from "./ranking";
import { clock, onBest, parseBest, readBestRaw, stageName, stageRoute } from "./shared";

// Three.js no se descarga hasta que alguien pulsa "Correr".
const Play = dynamic(() => import("./play"), { ssr: false, loading: () => <div className="fixed inset-0 z-[90] bg-midnight" /> });

const never = () => () => {};
/** Fuera de la web pública (vistas previas y local) se pueden probar todas las etapas. */
const isTestHost = () => !/(^|\.)acmmotorsport\.com$/.test(window.location.hostname);

export type LobbyProps = { locale: Locale; t: GameT; path: string; shopHref: string; guideHref: string | null; products: Record<string, ReactNode>; part: "today" | "list" };

function useGame(p: LobbyProps) {
  const today = useSyncExternalStore(never, () => madridDate(), () => null);
  const testing = useSyncExternalStore(never, isTestHost, () => false);
  const best = parseBest(useSyncExternalStore(onBest, readBestRaw, () => "{}"));
  const [playing, setPlaying] = useState<Stage | null>(null);
  const exit = useCallback(() => setPlaying(null), []);
  const product = playing?.products.map((s) => p.products[s]).find(Boolean) ?? Object.values(p.products)[0] ?? null;
  // En un portal: así tapa la cabecera y el aviso de cookies, que viven fuera de esta sección.
  const overlay = playing && createPortal(<Play key={playing.id} stage={playing} t={p.t} path={p.path} shopHref={p.shopHref} guideHref={p.guideHref} product={product} onExit={exit} />, document.body);
  return { today, testing, best, playing, setPlaying, overlay };
}

/** Botón de la etapa de hoy (o la que venga en el enlace compartido, si ya está abierta). */
export function Lobby(props: LobbyProps) {
  return props.part === "today" ? <Today {...props} /> : <StageList {...props} />;
}

function Today(props: LobbyProps) {
  const { t } = props, { today, testing, best, setPlaying, overlay } = useGame(props);
  const linked = useSyncExternalStore(never, () => new URLSearchParams(window.location.search).get("e"), () => null);
  const shared = linked ? stageById(linked) : null;
  const stage = today ? (shared && (testing || isOpen(shared, today)) ? shared : stageOfDay(today)) : null;
  const done = stage ? best[stage.id] : undefined;
  return (
    <div className="mt-8">
      <p className="min-h-[1.6em] text-lg">{stage && <>{stage.date === today && <>{t.todayIs}: </>}<strong>{stageName(stage, t)}</strong>, {stageRoute(stage, t)}</>}</p>
      <button type="button" disabled={!stage} onClick={() => setPlaying(stage)} className="mt-4 inline-flex h-16 items-center rounded-[var(--radius-btn)] bg-racing px-10 text-xl font-semibold text-paper transition-colors hover:bg-racing-dark">{t.play}</button>
      <p className="mt-3 min-h-[1.5em] tnum text-paper/80">{typeof done === "number" && <>{t.best}: {clock(done)}</>}</p>
      <p className="mt-3 max-w-[62ch] t-small text-paper/75">{stage && (stage.kind === "race" ? fill(t.inspired, { route: stageRoute(stage, t), km: stage.km! }) : t.trainingNote)}</p>
      {overlay}
    </div>
  );
}

function StageList(props: LobbyProps) {
  const { t, locale } = props, { today, testing, best, playing, setPlaying, overlay } = useGame(props);
  const day = new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", timeZone: "UTC" });
  return (
    <>
      {testing && <p className="mt-6 inline-block rounded-[4px] bg-ink px-3 py-1.5 t-small text-paper">{t.testing}</p>}
      <ol className="mt-8 border-b border-line-dark">
        {raceStages.map((s) => {
          const open = !!today && (testing || isOpen(s, today)), b = best[s.id], date = day.format(new Date(`${s.date}T00:00:00Z`));
          return (
            <li key={s.id} className="flex items-center gap-4 border-t border-line-dark py-4">
              <div className="min-w-0 flex-1">
                <p className={cn("t-sub", !open && "text-slate")}>{stageName(s, t)} <span className="font-normal">{stageRoute(s, t)}</span></p>
                <p className="t-small text-slate">{t.themes[s.theme]} · {open ? date : fill(t.opens, { date })}{typeof b === "number" && <span className="tnum"> · {t.best}: {clock(b)}</span>}</p>
              </div>
              {open && <button type="button" aria-label={`${t.playStage}: ${stageName(s, t)}`} onClick={() => setPlaying(s)} className="h-11 shrink-0 rounded-[var(--radius-btn)] bg-ink px-5 font-semibold text-paper hover:bg-racing">{t.playStage}</button>}
            </li>
          );
        })}
      </ol>
      {!playing && today && <TodayBoard stage={stageOfDay(today).id} t={t.ranking} />}
      {overlay}
    </>
  );
}
