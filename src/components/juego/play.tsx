"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Volume2, VolumeX, X } from "lucide-react";
import { buildCourse, type Course, type RoadNode } from "@/domain/juego/course";
import { DT, createSim, heading, medalFor, penalty, resetToRoute, step, targets, waypointHint, type Input, type Medal, type Sim, type SimEvent } from "@/domain/juego/sim";
import type { Stage } from "@/domain/juego/stages";
import { fill, type GameT } from "@/i18n/juego";
import { cn } from "@/lib/utils";
import { GameAudio } from "./audio";
import { clock, saveBest, stageName, stageRoute, type StageResult } from "./shared";
import { GameView } from "./view";
import { ArcadeEntry } from "./ranking";
import { drawStory } from "./story";
import { Vignette } from "./vignette";

type Phase = "loading" | "ready" | "count" | "run" | "paused" | "finishing" | "done" | "error";
type Props = { stage: Stage; t: GameT; path: string; shopHref: string; guideHref: string | null; product: ReactNode; onExit: () => void };
type Toast = { text: string; bad: boolean; id: number };

/** La partida a pantalla completa. Three.js vive en este archivo, que solo se descarga al pulsar "Correr". */
export default function Play({ stage, t, path, shopHref, guideHref, product, onExit }: Props) {
  const h = t.hud;
  const root = useRef<HTMLDivElement>(null), stageBox = useRef<HTMLDivElement>(null);
  const view = useRef<GameView | null>(null), sim = useRef<Sim | null>(null), audio = useRef<GameAudio | null>(null);
  const phaseRef = useRef<Phase>("loading");
  const [phase, setPhaseState] = useState<Phase>("loading");
  const setPhase = useCallback((p: Phase) => { phaseRef.current = p; setPhaseState(p); }, []);
  const [course] = useState<Course>(() => buildCourse(stage));
  const [progress, setProgress] = useState(0);
  const [node, setNode] = useState(1);
  const [count, setCount] = useState(3);
  const [toast, setToast] = useState<Toast | null>(null);
  const [muted, setMuted] = useState(false);
  const [lost, setLost] = useState(false);
  const [touch] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [result, setResult] = useState<(StageResult & { medal: Medal; record: boolean }) | null>(null);
  const [photo, setPhoto] = useState<HTMLCanvasElement | null>(null);
  const keys = useRef(new Set<string>()), pad = useRef({ steer: 0, gas: 0, brake: 0 }), kSteer = useRef(0);

  const say = useCallback((text: string, bad = false) => setToast({ text, bad, id: performance.now() }), []);
  useEffect(() => { if (!toast) return; const k = setTimeout(() => setToast(null), 1900); return () => clearTimeout(k); }, [toast]);

  const input = useCallback((dt: number): Input => {
    const k = keys.current, want = (k.has("right") ? 1 : 0) - (k.has("left") ? 1 : 0), d = want - kSteer.current, m = dt * (want ? 4.5 : 7);
    kSteer.current += Math.max(-m, Math.min(m, d));
    return { steer: pad.current.steer || kSteer.current, gas: k.has("gas") ? 1 : pad.current.gas, brake: k.has("brake") ? 1 : pad.current.brake };
  }, []);

  const finish = useCallback((s: Sim) => {
    const pen = penalty(s), total = s.time + pen;
    setResult({ time: s.time, penalty: pen, total, wps: [...s.wps], resets: s.resets, speeding: Math.ceil(s.speedingTime * 2), medal: medalFor(total, s.course), record: saveBest(stage.id, total) });
  }, [stage.id]);

  // Motor: carga, bucle y limpieza
  useEffect(() => {
    const box = stageBox.current!, canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full";
    box.append(canvas);
    let alive = true, raf = 0, last = performance.now(), acc = 0, angle = 2.4, beeped = -1, doneAt = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = (sim.current = createSim(course)), snd = (audio.current = new GameAudio());
    let v: GameView;
    try { v = view.current = new GameView(canvas, course); } catch { queueMicrotask(() => alive && setPhase("error")); return () => { alive = false; canvas.remove(); }; }
    void v.build((p) => alive && setProgress(p), () => alive).then(() => { if (alive) setPhase("ready"); });

    const onEvent = (e: SimEvent) => {
      if (e.type === "wp") { say(h.wpOk); snd.beep(880); setTimeout(() => snd.beep(1320), 90); }
      else if (e.type === "missed") { say(h.missed, true); snd.beep(180, 0.35, 0.2); }
      else if (e.type === "hit" || e.type === "crash") { if (e.type === "crash" || e.force > 0.15) say(e.type === "crash" ? h.crash : h.hit, true); snd.thump(); if (!calm) v.bump(e.type === "crash" ? 0.8 : e.force * 1.6); navigator.vibrate?.(60); }
      else if (e.type === "speeding") { say(h.speeding, true); snd.beep(220, 0.3, 0.2); }
      else if (e.type === "lost") setLost(true);
      else if (e.type === "reset") { say(h.resetDone, true); setLost(false); }
      else if (e.type === "node") setNode(e.index);
      else if (e.type === "finish") { doneAt = performance.now(); phaseRef.current = "finishing"; setPhaseState("finishing"); finish(s); snd.beep(660, 0.15); setTimeout(() => snd.beep(990, 0.3), 160); }
    };

    // Marcadores (data-h): se escriben directos en el DOM, sin volver a pintar React en cada fotograma
    const cache = new Map<string, HTMLElement | SVGElement>();
    const get = (k: string) => {
      let e = cache.get(k);
      if (!e?.isConnected) { const f = root.current?.querySelector<HTMLElement | SVGElement>(`[data-h="${k}"]`); if (!f) return null; cache.set(k, f); e = f; }
      return e;
    };
    const set = (k: string, x: string) => { const e = get(k); if (e && e.textContent !== x) e.textContent = x; };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.1); last = now;
      const p = phaseRef.current;
      if (p === "loading" || p === "paused") return;
      const inp = p === "run" ? input(dt) : { steer: 0, gas: 0, brake: 0 };
      if (p === "run" || p === "finishing" || p === "done") {
        acc += dt;
        while (acc >= DT) { step(s, inp); acc -= DT; }
        for (const e of s.events.splice(0)) onEvent(e);
        if (s.astray === 0) setLost(false);
      }
      angle += dt * 0.22;
      const portrait = canvas.clientHeight > canvas.clientWidth;
      v.render(s, dt, inp.brake > 0 && s.speed > 0.5, p === "ready" || p === "done" ? { angle, dist: portrait ? 9.5 : 7, height: 1.7, drop: p === "done" && portrait ? 3.2 : 0 } : undefined);
      if (p === "run") snd.update(s.speed, inp.gas, !s.air); else if (p === "count") snd.update(0, 0.3, true);
      if (p === "finishing" && now - doneAt > 1500) {
        snd.silence();
        try { setPhoto(v.photo(s, 1080, 1920)); } catch { /* sin foto no hay historia, pero el resultado sale igual */ }
        setPhase("done");
      }

      const nd = course.nodes[Math.max(s.node, 1)]!, remain = Math.max(0, nd.s - s.trip);
      set("speed", String(Math.round(Math.abs(s.speed) * 3.6))); set("trip", (s.trip / 1000).toFixed(2)); set("cap", `${heading(s)}°`);
      set("left", `${Math.round(remain / 5) * 5} m`); set("time", clock(s.time)); const pn = penalty(s); set("pen", pn ? `+${pn} s` : "");
      get("bar")?.style.setProperty("transform", `scaleX(${Math.min(1, remain / Math.max(nd.partial, 1))})`);
      const prev = course.nodes[Math.max(s.node - 1, 0)]!, diff = Math.abs(((heading(s) - prev.cap + 540) % 360) - 180);
      const cb = get("capBox"); if (cb) cb.dataset.ok = prev.offOut && diff <= 5 ? "1" : prev.offOut ? "0" : "";
      set("capGoal", prev.offOut ? `CAP ${prev.cap}°` : h.heading); // fuera de pista, el CAP que toca seguir ahora
      if (p === "run" && remain < 90 && beeped !== s.node && nd.kind !== "zoneOut") { beeped = s.node; snd.beep(nd.danger ? 520 : 700, 0.07, 0.09); if (nd.danger) setTimeout(() => snd.beep(520, 0.07, 0.09), 110); }
      const wp = p === "run" ? waypointHint(s) : null;
      get("arrow")?.style.setProperty("opacity", wp ? "1" : "0");
      if (wp) { get("arrowRot")?.style.setProperty("transform", `rotate(${wp.angle}rad)`); set("arrowDist", `${wp.finish ? h.finish : "WP"} ${Math.round(wp.distance)} m`); }
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => v.resize());
    ro.observe(box);
    const pause = () => { if (document.hidden && phaseRef.current === "run") { snd.silence(); setPhase("paused"); } };
    document.addEventListener("visibilitychange", pause);
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", pause); v.dispose(); snd.close(); canvas.remove(); };
  }, [course, finish, h, input, say, setPhase]);

  const restart = useCallback(() => {
    const s = sim.current!;
    Object.assign(s, createSim(course));
    pad.current = { steer: 0, gas: 0, brake: 0 }; keys.current.clear();
    setResult(null); setPhoto(null); setNode(1); setLost(false); setCount(3); setPhase("count");
  }, [course, setPhase]);

  const begin = useCallback(() => { audio.current?.start(); restart(); }, [restart]);
  const pauseGame = useCallback(() => { if (phaseRef.current === "run") { audio.current?.silence(); setPhase("paused"); } }, [setPhase]);
  const back = useCallback(() => { if (sim.current && phaseRef.current === "run") resetToRoute(sim.current); }, []);

  useEffect(() => {
    if (phase !== "count") return;
    audio.current?.beep(count > 0 ? 440 : 880, 0.14, 0.2);
    const k = setTimeout(() => (count > 1 ? setCount(count - 1) : setPhase("run")), 800);
    return () => clearTimeout(k);
  }, [phase, count, setPhase]);

  // Teclado, foco y scroll de la página
  useEffect(() => {
    const map: Record<string, string> = { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", Space: "brake" };
    const down = (e: KeyboardEvent) => {
      const p = phaseRef.current;
      if (e.code === "Escape") { if (p === "run") pauseGame(); else if (p !== "count") onExit(); return; }
      if (p !== "run" && p !== "count") return;
      const k = map[e.code];
      if (k) { keys.current.add(k); e.preventDefault(); }
      if (e.code === "KeyR" && !e.repeat) back();
    };
    const up = (e: KeyboardEvent) => { const k = map[e.code]; if (k) keys.current.delete(k); };
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur);
    const html = document.documentElement, old = html.style.overflow;
    html.style.overflow = "hidden"; root.current?.focus();
    // iPhone: al machacar el freno o el gas, Safari seleccionaba texto y sacaba el menú de copiar y pegar (y la lupa).
    // Cancelar el toque nativo en los mandos lo evita; los eventos pointer, que son los que usa el juego, siguen llegando.
    const el = root.current;
    const noSelect = (e: TouchEvent) => { if ((e.target as Element | null)?.closest?.("[data-ctl]")) e.preventDefault(); };
    el?.addEventListener("touchstart", noSelect, { passive: false });
    el?.addEventListener("touchend", noSelect, { passive: false });
    const noMenu = () => { if (phaseRef.current === "run" || phaseRef.current === "count") window.getSelection()?.removeAllRanges(); };
    document.addEventListener("selectionchange", noMenu);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); html.style.overflow = old; el?.removeEventListener("touchstart", noSelect); el?.removeEventListener("touchend", noSelect); document.removeEventListener("selectionchange", noMenu); };
  }, [back, onExit, pauseGame]);

  const onSteer = useCallback((v: number) => { pad.current.steer = v; }, []);
  const onGas = useCallback((v: number) => { pad.current.gas = v; }, []);
  const onBrake = useCallback((v: number) => { pad.current.brake = v; }, []);

  const note = (n: RoadNode) =>
    n.kind === "finish" ? h.finish : n.kind === "start" ? h.startBox : n.kind === "zoneIn" ? h.zoneIn : n.kind === "zoneOut" ? h.zoneOut : n.danger ? h.ditch
      : n.offOut ? h.offPiste : n.offIn ? h.rejoin : n.hOut > n.hIn ? h.right : h.left;
  const cur = course.nodes[node]!, next = course.nodes[node + 1];
  const playing = phase === "run" || phase === "count" || phase === "paused" || phase === "finishing";
  const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] px-6 font-semibold";
  const icon = "pointer-events-auto grid size-11 place-items-center rounded-full bg-ink/55 text-paper backdrop-blur-sm";

  return (
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`${t.crumb}: ${stageName(stage, t)}`} data-lenis-prevent className="fixed inset-0 z-[90] select-none overflow-hidden bg-midnight text-paper outline-none [-webkit-touch-callout:none] [-webkit-user-select:none]">
      <div ref={stageBox} className="absolute inset-0" />

      {playing && (
        <>
          {/* Roadbook */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start gap-2 p-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:p-4">
            <div className="w-full max-w-[380px] flex-1 overflow-hidden rounded-[6px] bg-paper text-ink shadow-[0_10px_30px_rgb(8_10_15/0.35)]">
              <div className="grid grid-cols-[4.9rem_1fr_6.6rem] divide-x divide-ink/20">
                <div className="flex flex-col justify-between p-2">
                  <span className="font-display text-[1.6rem] font-bold leading-none tracking-tight tnum">{(cur.s / 1000).toFixed(2)}</span>
                  <span className="mt-2 inline-block self-start border border-ink/50 px-1 text-xs tnum">{(cur.partial / 1000).toFixed(2)}</span>
                  <span data-h="left" className="mt-1 text-sm font-semibold text-racing tnum" />
                </div>
                <div className="grid place-items-center"><Vignette node={cur} className="h-[92px] w-auto short:h-[72px]" /></div>
                <div className="flex flex-col justify-between p-2 text-right">
                  <span className="text-xl font-black leading-none tracking-tight text-racing">{"!".repeat(cur.danger) || "\u00a0"}</span>
                  <span className="text-sm font-semibold leading-tight">{note(cur)}</span>
                  {cur.kind !== "finish" && <span className="text-sm leading-none">CAP <strong className="text-lg tnum">{cur.cap}°</strong></span>}
                </div>
              </div>
              <div className="h-1 bg-ink/10"><div data-h="bar" className="h-full origin-left bg-racing" /></div>
              {next && (
                <div className="flex items-center gap-3 border-t border-ink/15 bg-mist px-2 text-xs short:hidden">
                  <span className="w-[4rem] tnum">{(next.s / 1000).toFixed(2)}</span>
                  <Vignette node={next} className="h-9 w-9" />
                  <span className="flex-1 font-medium">{next.danger > 0 && <b className="text-racing">{"!".repeat(next.danger)} </b>}{note(next)}</span>
                  {next.kind !== "finish" && <span className="tnum">CAP {next.cap}°</span>}
                </div>
              )}
            </div>
            <div className="ml-auto flex shrink-0 flex-col gap-2 short:flex-row">
              <button type="button" onClick={pauseGame} aria-label={h.pause} className={icon}><Pause aria-hidden className="size-5" /></button>
              <button type="button" onClick={() => { audio.current?.mute(!muted); setMuted(!muted); }} aria-label={h.sound} aria-pressed={!muted} className={icon}>{muted ? <VolumeX aria-hidden className="size-5" /> : <Volume2 aria-hidden className="size-5" />}</button>
            </div>
          </div>

          {/* Flecha del waypoint: solo cuando estás cerca */}
          <div data-h="arrow" className="pointer-events-none absolute left-1/2 top-[33%] flex -translate-x-1/2 flex-col items-center opacity-0 transition-opacity short:top-[24%]">
            <svg data-h="arrowRot" viewBox="0 0 40 40" className="size-12 drop-shadow-[0_2px_6px_rgb(8_10_15/0.6)]" aria-hidden><path d="M20 3 33 34 20 27 7 34Z" fill="#ffc400" stroke="#080a0f" strokeWidth="2" strokeLinejoin="round" /></svg>
            <span data-h="arrowDist" className="mt-1 rounded-full bg-ink/65 px-2.5 py-0.5 text-sm font-semibold tnum" />
          </div>

          <div aria-live="polite" className="pointer-events-none absolute inset-x-0 top-[46%] flex justify-center px-4 short:top-[42%]">
            {toast && <p key={toast.id} className={cn("rounded-[6px] px-4 py-2 text-lg font-semibold", toast.bad ? "bg-racing" : "bg-ink/75")}>{toast.text}</p>}
            {phase === "count" && !toast && <p key={count} className="t-hero tnum drop-shadow-[0_4px_20px_rgb(8_10_15/0.6)]">{count}</p>}
          </div>

          {/* Instrumentos y mandos */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-14 sm:px-5">
            {lost && phase === "run" && (
              <div className="mb-3 flex justify-center"><button type="button" onClick={back} className={cn(btn, "pointer-events-auto bg-paper text-ink")}>{h.lost}. {h.reset}</button></div>
            )}
            <div className={cn("mx-auto flex max-w-[640px] items-end justify-between gap-3 tnum", touch && "short:absolute short:inset-x-[33%] short:bottom-3 short:gap-2")}>
              <div><span data-h="speed" className="t-display leading-none short:text-3xl">0</span> <span className="text-sm opacity-80">km/h</span></div>
              <div data-h="capBox" className="rounded-[4px] px-2 py-1 text-center transition-colors data-[ok='0']:bg-ink/60 data-[ok='1']:bg-[#1c7c43]"><span data-h="capGoal" className={cn("block text-xs", "in-data-[ok='0']:text-sm in-data-[ok='0']:font-bold in-data-[ok='0']:text-[#ffc400] in-data-[ok='1']:text-sm in-data-[ok='1']:font-bold")}>{h.heading}</span><span data-h="cap" className="text-2xl font-bold leading-none short:text-lg" /></div>
              <div className="py-1 text-center"><span className="block text-xs opacity-80">{h.trip}</span><span data-h="trip" className="text-2xl font-bold leading-none short:text-lg">0.00</span></div>
              <div className="py-1 text-right"><span data-h="pen" className="block min-h-[1.1em] text-sm font-semibold text-[#ffb3b9]" /><span data-h="time" className="text-2xl font-bold leading-none short:text-lg">0:00.0</span></div>
            </div>
            {touch && (
              <div className="mt-3 flex items-end justify-between gap-4 [touch-action:none]">
                <SteerPad label={h.steer} onChange={onSteer} />
                <div className="flex items-end gap-3">
                  <Pedal label={h.brake} onChange={onBrake} className="h-[92px] w-[68px] border border-paper/30 bg-ink/55 active:bg-ink/80" />
                  <Pedal label={h.gas} onChange={onGas} className="h-[112px] w-[84px] bg-racing active:bg-racing-dark" />
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {(phase === "loading" || phase === "ready" || phase === "error") && (
        <div className={cn("absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-midnight via-midnight/55 to-midnight/10 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10", phase === "loading" && "bg-midnight")}>
          <button type="button" onClick={onExit} aria-label={h.exit} className={cn(icon, "absolute right-4 top-[max(1rem,env(safe-area-inset-top))]")}><X aria-hidden className="size-5" /></button>
          <div className="mx-auto w-full max-w-[640px]">
            <p className="font-semibold text-paper/80">{stageName(stage, t)}</p>
            <h2 className="t-display mt-1">{stageRoute(stage, t)}</h2>
            {phase === "error" ? <p className="mt-4 text-lg">{h.noWebgl}</p> : (
              <>
                <p className="mt-4 text-paper/85">{h.tip}</p>
                <p className="mt-1 text-paper/85">{touch ? h.touch : h.keys}</p>
                {phase === "loading"
                  ? <div className="mt-6" role="status"><p className="text-sm">{h.loading}</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper/20"><div className="h-full origin-left bg-racing" style={{ transform: `scaleX(${progress})` }} /></div></div>
                  : <button type="button" autoFocus onClick={begin} className={cn(btn, "mt-6 h-14 w-full bg-racing text-lg hover:bg-racing-dark sm:w-auto sm:px-12")}>{h.start}</button>}
              </>
            )}
          </div>
        </div>
      )}

      {phase === "paused" && (
        <div className="absolute inset-0 grid place-items-center bg-ink/70 p-6">
          <div className="flex w-full max-w-xs flex-col gap-3">
            <h2 className="t-title mb-2 text-center">{h.pause}</h2>
            <button type="button" autoFocus onClick={() => setPhase("run")} className={cn(btn, "bg-racing hover:bg-racing-dark")}>{h.resume}</button>
            <button type="button" onClick={() => { setPhase("run"); back(); }} className={cn(btn, "bg-paper text-ink")}>{h.reset}</button>
            <button type="button" onClick={restart} className={cn(btn, "border border-paper/40")}>{h.restart}</button>
            <button type="button" onClick={onExit} className={cn(btn, "border border-paper/40")}>{h.exit}</button>
          </div>
        </div>
      )}

      {phase === "done" && result && <Result {...{ stage, t, path, shopHref, guideHref, product, onExit, course, result, photo }} onAgain={begin} />}
    </div>
  );
}

/** Volante táctil: cuanto más lejos del centro, más giras. */
function SteerPad({ label, onChange }: { label: string; onChange: (v: number) => void }) {
  const [x, setX] = useState(0);
  const at = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), v = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width * 0.4)));
    setX(v); onChange(Math.sign(v) * Math.abs(v) ** 1.35);
  };
  const end = () => { setX(0); onChange(0); };
  return (
    <div role="slider" aria-label={label} aria-valuemin={-100} aria-valuemax={100} aria-valuenow={Math.round(x * 100)} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); at(e); }} onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e); }} onPointerUp={end} onPointerCancel={end} onContextMenu={(e) => e.preventDefault()} data-ctl className="pointer-events-auto relative flex h-[92px] w-[46%] max-w-[260px] items-center justify-between rounded-[14px] short:max-w-[210px] border border-paper/30 bg-ink/45 px-3 [touch-action:none]">
      <ChevronLeft aria-hidden className="size-8" /><ChevronRight aria-hidden className="size-8" />
      <span className="absolute left-1/2 top-1/2 -ml-7 -mt-7 size-14 rounded-full bg-paper/85" style={{ transform: `translateX(${x * 58}px)` }} />
    </div>
  );
}

function Pedal({ label, onChange, className }: { label: string; onChange: (v: number) => void; className: string }) {
  const off = () => onChange(0);
  return <button type="button" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onChange(1); }} onPointerUp={off} onPointerCancel={off} onLostPointerCapture={off} onContextMenu={(e) => e.preventDefault()} data-ctl className={cn("pointer-events-auto select-none rounded-[14px] text-xs font-semibold [-webkit-touch-callout:none] [-webkit-user-select:none] [touch-action:none]", className)}>{label}</button>;
}

const SQUARE = { ok: "🟩", missed: "🟥", pending: "🟥" } as const;
const MEDAL = { gold: "🥇", silver: "🥈", bronze: "🥉" } as const;

function Result({ stage, t, path, shopHref, guideHref, product, onExit, onAgain, course, result: r, photo }: Props & { course: Course; photo: HTMLCanvasElement | null; onAgain: () => void; result: StageResult & { medal: Medal; record: boolean } }) {
  const x = t.result, [copied, setCopied] = useState(false);
  const missed = r.wps.filter((w) => w !== "ok").length, goal = targets(course);
  const nextMedal = r.medal === "gold" ? null : r.medal === "silver" ? "gold" : r.medal === "bronze" ? "silver" : "bronze";
  const url = `${window.location.origin}${path}?e=${stage.id}`;
  const text = `${t.crumb} · ${stageName(stage, t)}${stage.from ? ` (${stageRoute(stage, t)})` : ""}\n${r.wps.map((w) => SQUARE[w]).join("")}\n⏱ ${clock(r.total)}${r.penalty ? ` (+${r.penalty} s)` : ""} ${r.medal ? MEDAL[r.medal] : ""}`.trimEnd();
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ text: `${text}\n${url}` }); return; }
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true); setTimeout(() => setCopied(false), 1800);
    } catch { /* cancelado */ }
  };
  // La historia se prepara al llegar: así, al pulsar, el móvil abre el menú de compartir al momento.
  const [story, setStory] = useState<File | null>(null), [storyDone, setStoryDone] = useState(false);
  const site = `${window.location.host.replace(/^www\./, "")}${path}`, link = `https://${window.location.host}${path}?e=${stage.id}`;
  const stageLabel = stageName(stage, t), routeLabel = stageRoute(stage, t), squares = r.wps.map((w) => SQUARE[w]).join(""), medal = r.medal ? MEDAL[r.medal] : "", timeLabel = clock(r.total);
  useEffect(() => {
    if (!photo) return;
    let alive = true;
    void drawStory(photo, { kicker: `ACM · ${t.crumb}`.toUpperCase(), stage: stageLabel.toUpperCase(), route: routeLabel.toUpperCase(), time: timeLabel, wps: squares, medal, challenge: x.challenge.toUpperCase(), link: site.toUpperCase() })
      .then((cv) => cv.toBlob((b) => { if (alive && b) setStory(new File([b], "etapa-del-dia.jpg", { type: "image/jpeg" })); }, "image/jpeg", 0.9));
    return () => { alive = false; };
  }, [photo, t.crumb, stageLabel, routeLabel, timeLabel, squares, medal, x.challenge, site]);
  const toStory = async () => {
    if (!story) return;
    navigator.clipboard?.writeText(link).catch(() => {});
    setStoryDone(true);
    if (navigator.canShare?.({ files: [story] })) { try { await navigator.share({ files: [story] }); } catch { /* cancelado */ } return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(story); a.download = story.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  const row = "flex items-baseline justify-between gap-4 border-t border-line-dark py-2.5";
  const btn = "inline-flex h-12 items-center justify-center rounded-[var(--radius-btn)] px-6 font-semibold";
  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-ink/45 [touch-action:pan-y]">
      <div className="mx-auto flex min-h-full max-w-[900px] items-end sm:items-center sm:p-6">
        <div className="on-paper mt-[34vh] w-full select-text rounded-t-[12px] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:mt-0 sm:rounded-[12px] sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="text-slate">{stageName(stage, t)} · {stageRoute(stage, t)}</p>
              <h2 className="t-title mt-1">{r.medal ? `${x[r.medal]} ${MEDAL[r.medal]}` : x.none}</h2>
              <p className="t-hero mt-3 tnum">{clock(r.total)}</p>
              <p className="mt-2 text-2xl tracking-wider" aria-hidden>{r.wps.map((w) => SQUARE[w]).join("")}</p>
              {r.record && <p className="mt-2 font-semibold text-racing">{x.record}</p>}
              <dl className="mt-5 tnum">
                <div className={row}><dt>{x.time}</dt><dd className="font-semibold">{clock(r.time)}</dd></div>
                {missed > 0 && <div className={row}><dt>{x.waypoints}: {missed}</dt><dd className="font-semibold">+{missed * 30} s</dd></div>}
                {r.resets > 0 && <div className={row}><dt>{x.resets}: {r.resets}</dt><dd className="font-semibold">+{r.resets * 15} s</dd></div>}
                {r.speeding > 0 && <div className={row}><dt>{x.speeding}</dt><dd className="font-semibold">+{r.speeding} s</dd></div>}
              </dl>
              {missed === 0 && <p className="text-slate">{x.clean}</p>}
              {nextMedal && <p className="mt-1 text-slate">{fill(x.nextMedal, { medal: x[nextMedal], time: clock(goal[nextMedal]) })}</p>}
              <ArcadeEntry stage={stage.id} total={r.total} t={t.ranking} />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`} target="_blank" rel="noopener noreferrer" className={cn(btn, "bg-[#1a7f4b] text-paper hover:bg-[#146a3d]")}>{x.whatsapp}</a>
                <button type="button" onClick={share} className={cn(btn, "bg-ink text-paper hover:bg-ink/85")}>{copied ? x.copied : x.share}</button>
                {story && <button type="button" onClick={toStory} className={cn(btn, "bg-racing text-paper hover:bg-racing-dark sm:col-span-2")}>{x.story}</button>}
                {storyDone && <p role="status" className="rounded-[6px] bg-mist px-4 py-3 sm:col-span-2">{x.storyHint}</p>}
                <button type="button" onClick={onAgain} className={cn(btn, "border border-ink/30 hover:bg-mist")}>{x.again}</button>
                <button type="button" onClick={onExit} className={cn(btn, "border border-ink/30 hover:bg-mist")}>{x.close}</button>
              </div>
              <p className="mt-4 text-slate">{x.tomorrow} {guideHref && <Link href={guideHref} className="link-u text-ink">{t.guideCta}</Link>}</p>
            </div>
            <div>
              <h3 className="t-sub">{x.wear}</h3>
              <div className="mt-3 max-w-[260px]">{product}</div>
              <Link href={shopHref} className="link-u mt-4 inline-block">{x.shop}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
