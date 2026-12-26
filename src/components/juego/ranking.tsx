"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cleanName, validName, type Board } from "@/domain/juego/ranking";
import { fill, type GameT } from "@/i18n/juego";
import { cn } from "@/lib/utils";
import { clock } from "./shared";

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", NAME = "acm.juego.nombre", ID = "acm.juego.id";
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* modo privado */ } };
function playerId() {
  const old = read(ID);
  if (old) return old;
  const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6]! & 15) | 64; b[8] = (b[8]! & 63) | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  const id = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  write(ID, id);
  return id;
}

/** Los diez mejores. undefined = cargando; null = no disponible (no se enseña nada). */
export function useBoard(stage: string | null) {
  const [state, setState] = useState<{ stage: string; board: Board | null } | null>(null);
  useEffect(() => {
    if (!stage) return;
    const c = new AbortController();
    fetch(`/api/juego?etapa=${stage}`, { signal: c.signal }).then((r) => (r.ok ? (r.json() as Promise<Board>) : null)).then((board) => setState({ stage, board }), (e: unknown) => { if (!(e instanceof DOMException && e.name === "AbortError")) setState({ stage, board: null }); });
    return () => c.abort();
  }, [stage]);
  return [state?.stage === stage ? state?.board : undefined, (board: Board) => stage && setState({ stage, board })] as const;
}

export function BoardList({ board, t }: { board: Board; t: GameT["ranking"] }) {
  if (!board.top.length) return <p className="mt-3 text-slate">{t.empty}</p>;
  return (
    <ol className="mt-3 tnum">
      {board.top.map((s, i) => (
        <li key={i} className={cn("flex items-baseline gap-4 border-t border-line-dark py-1.5 text-lg", board.rank === i + 1 && "bg-racing px-2 font-semibold text-paper")}>
          <span className="w-6 text-right opacity-60">{i + 1}</span><span className="flex-1 font-display font-bold tracking-[0.18em]">{s.name}</span><span>{clock(s.tenths / 10)}</span>
        </li>
      ))}
    </ol>
  );
}

/** Fin de partida de recreativa: tres letras y a la tabla. Sin registro. */
export function ArcadeEntry({ stage, total, t }: { stage: string; total: number; t: GameT["ranking"] }) {
  const [board, setBoard] = useBoard(stage);
  const [letters, setLetters] = useState(() => (read(NAME) ?? "ACM").padEnd(3, "A").slice(0, 3).split(""));
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "bad" | "error">("idle");
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  if (!board) return null;
  const put = (i: number, c: string) => { setStatus("idle"); setLetters((l) => l.map((x, j) => (j === i ? c : x))); };
  const spin = (i: number, d: number) => put(i, ABC[(ABC.indexOf(letters[i]!) + d + ABC.length) % ABC.length]!);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const name = letters.join("");
    if (!validName(name)) { setStatus("bad"); return; }
    setStatus("saving"); write(NAME, name);
    try {
      const r = await fetch("/api/juego", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ stage, player: playerId(), name, tenths: Math.round(total * 10) }) });
      if (!r.ok) throw new Error();
      setBoard((await r.json()) as Board); setStatus("saved");
    } catch { setStatus("error"); }
  };
  return (
    <section className="mt-6 rounded-[8px] bg-mist p-4 sm:p-5" aria-labelledby="ranking">
      <h3 id="ranking" className="t-sub">{status === "saved" ? (board.rank ? fill(t.rank, { n: board.rank }) : t.out) : t.enter}</h3>
      {status !== "saved" && (
        <form onSubmit={submit} className="mt-3 flex flex-wrap items-center gap-4">
          <div className="flex gap-2">
            {letters.map((l, i) => (
              <div key={i} className="flex flex-col items-center">
                <button type="button" onClick={() => spin(i, 1)} aria-label={`${t.up} ${i + 1}`} className="grid h-9 w-14 place-items-center"><ChevronUp aria-hidden /></button>
                <input ref={(e) => { boxes.current[i] = e; }} value={l} aria-label={`${t.letter} ${i + 1}`} autoComplete="off" autoCapitalize="characters" enterKeyHint="done" onFocus={(e) => e.currentTarget.select()} onChange={(e) => { const c = cleanName(e.target.value.slice(-1)); if (c) { put(i, c); boxes.current[i + 1]?.focus(); } }} className="h-14 w-14 rounded-[6px] bg-ink text-center font-display text-3xl font-bold text-paper caret-transparent" />
                <button type="button" onClick={() => spin(i, -1)} aria-label={`${t.down} ${i + 1}`} className="grid h-9 w-14 place-items-center"><ChevronDown aria-hidden /></button>
              </div>
            ))}
          </div>
          <button type="submit" disabled={status === "saving"} className="h-12 rounded-[var(--radius-btn)] bg-racing px-6 font-semibold text-paper hover:bg-racing-dark">{status === "saving" ? t.saving : t.save}</button>
          {(status === "bad" || status === "error") && <p role="alert" className="w-full font-medium text-racing">{status === "bad" ? t.bad : t.error}</p>}
        </form>
      )}
      <BoardList board={board} t={t} />
    </section>
  );
}

/** Tabla de hoy en la página del juego. */
export function TodayBoard({ stage, t }: { stage: string | null; t: GameT["ranking"] }) {
  const [board] = useBoard(stage);
  if (!board) return null;
  return <div className="mt-10 max-w-[420px]"><h3 className="t-sub">{t.title}</h3><BoardList board={board} t={t} /></div>;
}
