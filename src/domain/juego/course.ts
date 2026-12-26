import { angDiff, clamp, lerp, mulberry32, noise2, smoothstep, toCap } from "./random";
import type { Stage, ThemeId } from "./stages";

/**
 * Recorrido y terreno de una etapa, sin gráficos (se puede probar en vitest).
 * Ejes: x = este, z = sur. Rumbo 0 = norte (−z), 90° = este (+x).
 */
export const STEP = 4;

export type NodeKind = "start" | "turn" | "cap" | "danger" | "zoneIn" | "zoneOut" | "finish";
export type RoadNode = {
  kind: NodeKind;
  s: number;
  /** Distancia desde la viñeta anterior. */
  partial: number;
  x: number; z: number;
  /** Rumbo de llegada y de salida, en radianes. */
  hIn: number; hOut: number;
  /** CAP de salida en grados. */
  cap: number;
  /** Exclamaciones (0-3). */
  danger: 0 | 1 | 2 | 3;
  /** Pistas falsas que salen del cruce: ángulo respecto al rumbo de llegada. */
  decoys: number[];
  /** Se llega / se sale fuera de pista. */
  offIn: boolean; offOut: boolean;
  /** Hay waypoint tras esta viñeta. */
  wp: boolean;
};
export type Waypoint = { s: number; x: number; z: number; r: number };
type Line = { x: Float32Array; z: Float32Array; n: number };
export type Decoy = Line & { len: number };

export type Course = {
  stage: Stage;
  length: number;
  path: Line & { h: Float32Array; y: Float32Array; off: Float32Array };
  nodes: RoadNode[];
  waypoints: Waypoint[];
  decoys: Decoy[];
  zone: { from: number; to: number; limitKmh: number } | null;
  height: (x: number, z: number) => number;
  rawHeight: (x: number, z: number) => number;
  /** 0 = firme, 1 = arena de duna. */
  sand: (x: number, z: number) => number;
  nearest: (x: number, z: number, maxDist?: number) => Near | null;
  nearestDecoy: (x: number, z: number) => { d: number; side: number; fade: number } | null;
  props: (cx: number, cz: number) => Prop[];
};
/** `side` es la distancia lateral con signo; `off`, cuánto se ha borrado la pista. */
export type Near = { s: number; d: number; side: number; off: number; i: number };
export type PropKind = "rock" | "bush" | "palm" | "tree" | "house" | "cairn";
export type Prop = { kind: PropKind; x: number; z: number; y: number; size: number; rot: number; r: number; tone: number };

type Relief = { hill: number; hillF: number; ridge: number; dune: number; duneF: number; duneMix: number; rocks: number; bushes: number; palms: number; trees: number };
export const relief: Record<ThemeId, Relief> = {
  algarve: { hill: 15, hillF: 1 / 230, ridge: 0.25, dune: 0, duneF: 0, duneMix: 0, rocks: 2.5, bushes: 16, palms: 0, trees: 6 },
  steppe: { hill: 10, hillF: 1 / 280, ridge: 0.35, dune: 0, duneF: 0, duneMix: 0, rocks: 7, bushes: 22, palms: 0, trees: 0 },
  hamada: { hill: 9, hillF: 1 / 320, ridge: 0.4, dune: 6, duneF: 1 / 78, duneMix: 0.42, rocks: 9, bushes: 7, palms: 0.5, trees: 0.5 },
  atlas: { hill: 32, hillF: 1 / 240, ridge: 0.7, dune: 0, duneF: 0, duneMix: 0, rocks: 14, bushes: 9, palms: 0.1, trees: 1.3 },
  sahara: { hill: 7, hillF: 1 / 360, ridge: 0.15, dune: 10, duneF: 1 / 92, duneMix: 0.85, rocks: 2, bushes: 5, palms: 0.12, trees: 0 },
  palmeral: { hill: 7, hillF: 1 / 260, ridge: 0.2, dune: 0, duneF: 0, duneMix: 0, rocks: 5, bushes: 12, palms: 6, trees: 0.8 },
};

export const CHUNK = 120;
const CELL = 32;
const key = (a: number, b: number) => (a + 5000) * 10000 + (b + 5000);

function makeIndex(lines: Line[]) {
  const map = new Map<number, number[]>();
  lines.forEach((l, li) => {
    for (let i = 0; i < l.n; i++) {
      const k = key(Math.floor(l.x[i]! / CELL), Math.floor(l.z[i]! / CELL));
      const arr = map.get(k);
      const v = li * 100000 + i;
      if (arr) arr.push(v); else map.set(k, [v]);
    }
  });
  return (x: number, z: number, max: number) => {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL), R = Math.ceil(max / CELL);
    let best = -1, bd = max * max;
    for (let a = cx - R; a <= cx + R; a++) for (let b = cz - R; b <= cz + R; b++) {
      const arr = map.get(key(a, b));
      if (!arr) continue;
      for (const v of arr) {
        const l = lines[Math.floor(v / 100000)]!, i = v % 100000;
        const dx = l.x[i]! - x, dz = l.z[i]! - z, d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = v; }
      }
    }
    return best;
  };
}

/** Proyección sobre la línea alrededor del punto i: parámetro continuo t (en índices) y distancia lateral con signo. */
function project(l: Line, i: number, x: number, z: number) {
  let out = { t: i, side: 0, d: Infinity };
  for (const a of [i - 1, i]) {
    if (a < 0 || a >= l.n - 1) continue;
    const ax = l.x[a]!, az = l.z[a]!, bx = l.x[a + 1]! - ax, bz = l.z[a + 1]! - az;
    const len2 = bx * bx + bz * bz;
    const u = clamp(((x - ax) * bx + (z - az) * bz) / len2, 0, 1);
    const px = x - (ax + bx * u), pz = z - (az + bz * u);
    const d = Math.hypot(px, pz);
    if (d < out.d) out = { t: a + u, d, side: Math.sign(bx * pz - bz * px) * d };
  }
  return out;
}

type Plan = { kind: NodeKind; seg: number; turn: number; danger: 0 | 1 | 2 | 3; off: boolean };

export function buildCourse(stage: Stage): Course {
  const rnd = mulberry32(stage.seed);
  const range = (a: number, b: number) => a + (b - a) * rnd();
  const R = relief[stage.theme];
  const seed = stage.seed % 100000;
  const main = (stage.bearing * Math.PI) / 180;
  const maxDev = 1.2;

  // 1. Guion de viñetas: giros, peligros, tramos a CAP y una zona de velocidad.
  const plan: Plan[] = [{ kind: "start", seg: range(150, 190), turn: 0, danger: 0, off: false }];
  let total = plan[0]!.seg, dev = 0, left = stage.offPiste, sinceDanger = 0, sinceOff = 9;
  const zoneAt = stage.kind === "race" && stage.number === 0 ? Infinity : stage.length * range(0.42, 0.6);
  let zoned = false;
  while (total < stage.length - 260) {
    if (!zoned && total > zoneAt && !plan[plan.length - 1]!.off) {
      zoned = true;
      plan.push({ kind: "zoneIn", seg: 150, turn: 0, danger: 0, off: false }, { kind: "zoneOut", seg: range(130, 180), turn: 0, danger: 0, off: false });
      total += 310; sinceDanger++; sinceOff++;
      continue;
    }
    const prevOff = plan[plan.length - 1]!.off;
    const wantOff = left > 0 && !prevOff && sinceOff > 1 && total > 420 && rnd() < 0.34 + (total / stage.length) * 0.6;
    if (!prevOff && !wantOff && sinceDanger >= 2 && rnd() < 0.6) {
      const seg = range(150, 220);
      plan.push({ kind: "danger", seg, turn: 0, danger: (1 + Math.floor(rnd() * 2.999)) as 1 | 2 | 3, off: false });
      total += seg; sinceDanger = 0; sinceOff++;
      continue;
    }
    // Giro dentro del abanico permitido: así el recorrido nunca se cruza consigo mismo.
    const mag = range(0.5, 1.5);
    let turn = (rnd() < 0.5 ? -1 : 1) * mag;
    if (Math.abs(dev + turn) > maxDev) turn = -turn;
    if (Math.abs(dev + turn) > maxDev) turn = clamp(dev + turn, -maxDev, maxDev) - dev;
    if (Math.abs(turn) < 0.4) turn = dev > 0 ? -0.8 : 0.8;
    dev += turn;
    const seg = wantOff ? range(240, 330) : range(170, 270);
    plan.push({ kind: wantOff ? "cap" : "turn", seg, turn, danger: 0, off: wantOff });
    if (wantOff) { left--; sinceOff = 0; } else sinceOff++;
    total += seg; sinceDanger++;
  }
  if (plan[plan.length - 1]!.off) { plan.push({ kind: "turn", seg: 170, turn: dev > 0 ? -0.6 : 0.6, danger: 0, off: false }); total += 170; }

  // 2. Trazado: se integra el rumbo. Las curvas duran 44 m y entre viñetas la pista serpentea sin cambiar de CAP.
  const n = Math.ceil(total / STEP) + 26; // 100 m de pista tras la meta para frenar
  const px = new Float32Array(n), pz = new Float32Array(n), ph = new Float32Array(n), off = new Float32Array(n);
  const nodes: RoadNode[] = [];
  let s0 = 0, H = main, x = 0, z = 0, i = 0;
  const marks: { s: number; H: number; prevH: number; p: Plan; amp: number; waves: number }[] = [];
  for (const p of plan) {
    const prevH = H;
    H += p.turn;
    marks.push({ s: s0, H, prevH, p, amp: p.off || p.kind.startsWith("zone") || p.kind === "danger" ? 0 : range(-0.3, 0.3), waves: p.seg > 220 ? 2 : 1 });
    s0 += p.seg;
  }
  const length = s0;
  let mi = 0;
  for (i = 0; i < n; i++) {
    const s = i * STEP;
    while (mi < marks.length - 1 && marks[mi + 1]!.s <= s) mi++;
    const m = marks[mi]!, local = s - m.s;
    const t = clamp(local / 44, 0, 1);
    let h = lerp(m.prevH, m.H, t);
    const w0 = 48, w1 = m.p.seg - 10;
    if (local > w0 && local < w1) h += m.amp * Math.sin(((local - w0) / (w1 - w0)) * Math.PI * 2 * m.waves);
    px[i] = x; pz[i] = z; ph[i] = h;
    const next = marks[mi + 1];
    off[i] = m.p.off ? smoothstep(18, 60, local) * (1 - smoothstep(m.p.seg - 26, m.p.seg, local)) : 0;
    if (!next && local > m.p.seg) off[i] = 0;
    x += Math.sin(h) * STEP; z -= Math.cos(h) * STEP;
  }
  const at = (s: number) => {
    const t = clamp(s / STEP, 0, n - 1.001), a = Math.floor(t), u = t - a;
    return { x: lerp(px[a]!, px[a + 1]!, u), z: lerp(pz[a]!, pz[a + 1]!, u), h: ph[a]! };
  };
  const path: Line = { x: px, z: pz, n };
  const findMain = makeIndex([path]);

  // 3. Pistas falsas en los cruces.
  const decoys: Decoy[] = [];
  const waypoints: Waypoint[] = [];
  marks.forEach((m, k) => {
    const pos = at(m.s);
    const node: RoadNode = {
      kind: m.p.kind, s: m.s, partial: k ? m.s - marks[k - 1]!.s : 0, x: pos.x, z: pos.z,
      hIn: m.prevH, hOut: m.H, cap: toCap(m.H), danger: m.p.danger, decoys: [],
      offIn: k > 0 && marks[k - 1]!.p.off, offOut: m.p.off, wp: false,
    };
    if ((m.p.kind === "turn" || m.p.kind === "cap") && !node.offIn) {
      const options = [0, -Math.sign(m.p.turn) * range(0.6, 1.3), m.p.turn + Math.sign(m.p.turn) * 0.9].filter((a) => Math.abs(a - m.p.turn) > 0.55 && Math.abs(a) < 1.9);
      const want = rnd() < 0.4 ? 2 : 1;
      for (const a of options.sort(() => rnd() - 0.5)) {
        if (node.decoys.length >= want) break;
        const len = range(150, 230), c = Math.ceil(len / STEP);
        const dx = new Float32Array(c), dz = new Float32Array(c);
        let qx = pos.x, qz = pos.z, ok = true;
        const bend = range(-0.35, 0.35);
        for (let j = 0; j < c; j++) {
          dx[j] = qx; dz[j] = qz;
          const h = m.prevH + a * clamp((j * STEP) / 36, 0, 1) + bend * (j / c);
          qx += Math.sin(h) * STEP; qz -= Math.cos(h) * STEP;
          if (j * STEP > 80 && findMain(qx, qz, 34) >= 0) { ok = false; break; }
        }
        if (ok) { decoys.push({ x: dx, z: dz, n: c, len }); node.decoys.push(a); }
      }
    }
    if (node.kind === "cap" || node.offIn || node.decoys.length > 0) {
      node.wp = true;
      const s = m.p.off ? m.s + m.p.seg - 30 : m.s + Math.min(100, m.p.seg - 40);
      const w = at(s);
      waypoints.push({ s, x: w.x, z: w.z, r: m.p.off ? 34 : 24 });
    }
    nodes.push(node);
  });
  const end = at(length), last = marks[marks.length - 1]!;
  nodes.push({ kind: "finish", s: length, partial: length - last.s, x: end.x, z: end.z, hIn: last.H, hOut: last.H, cap: toCap(last.H), danger: 0, decoys: [], offIn: false, offOut: false, wp: false });
  const findDecoy = makeIndex(decoys);

  const zi = nodes.find((q) => q.kind === "zoneIn"), zo = nodes.find((q) => q.kind === "zoneOut");
  const zone = zi && zo ? { from: zi.s, to: zo.s, limitKmh: 50 } : null;

  // 4. Relieve.
  const sand = (qx: number, qz: number) => {
    if (!R.dune) return 0;
    const m = noise2(qx / 340, qz / 340, seed + 7) * 0.5 + 0.5;
    return smoothstep(1 - R.duneMix - 0.12, 1 - R.duneMix + 0.12, m);
  };
  const windX = Math.cos(seed), windZ = Math.sin(seed);
  const rawHeight = (qx: number, qz: number) => {
    const fx = qx * R.hillF, fz = qz * R.hillF;
    const a = noise2(fx, fz, seed), b = noise2(fx * 2.1, fz * 2.1, seed + 1), c = noise2(fx * 4.7, fz * 4.7, seed + 2);
    const smooth = a + b * 0.42 + c * 0.13;
    const ridged = 1 - 2 * Math.abs(noise2(fx * 1.4, fz * 1.4, seed + 3)) + c * 0.2;
    let h = R.hill * lerp(smooth, ridged, R.ridge);
    if (R.dune) {
      const k = sand(qx, qz);
      if (k > 0) {
        const warp = noise2(qx / 130, qz / 130, seed + 5) * 0.62 + noise2(qx / 47, qz / 47, seed + 6) * 0.1;
        const v = (qx * windX + qz * windZ) * R.duneF + warp;
        const f = v - Math.floor(v);
        const prof = f < 0.7 ? smoothstep(0, 0.7, f) : 1 - smoothstep(0.7, 1, f);
        const vary = 0.62 + 0.38 * noise2(qx / 160, qz / 160, seed + 8);
        h += prof * R.dune * vary * k;
      }
    }
    return h;
  };
  // Altura del eje de la pista: terreno suavizado, menos las zanjas de las viñetas de peligro.
  const py = new Float32Array(n), rawY = new Float32Array(n);
  for (i = 0; i < n; i++) rawY[i] = rawHeight(px[i]!, pz[i]!);
  for (i = 0; i < n; i++) {
    const w = off[i]! > 0.5 ? 3 : 7;
    let sum = 0, c = 0;
    for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++) { sum += rawY[j]!; c++; }
    py[i] = sum / c;
  }
  const ditches = nodes.filter((q) => q.danger).map((q) => ({ s: q.s, depth: [0, 0.5, 0.95, 1.5][q.danger]! }));
  const pathY = (t: number) => {
    const a = clamp(Math.floor(t), 0, n - 2), u = clamp(t - a, 0, 1);
    let y = lerp(py[a]!, py[a + 1]!, u);
    const s = t * STEP;
    for (const d of ditches) {
      const q = Math.abs(s - d.s);
      if (q < 9) y -= d.depth * (0.5 + 0.5 * Math.cos((q / 9) * Math.PI));
    }
    return y;
  };
  const nearest = (qx: number, qz: number, max = 40): Near | null => {
    const v = findMain(qx, qz, max);
    if (v < 0) return null;
    const p = project(path, v, qx, qz);
    const a = clamp(Math.floor(p.t), 0, n - 2);
    return { s: p.t * STEP, d: p.d, side: p.side, off: lerp(off[a]!, off[a + 1]!, p.t - a), i: v };
  };
  const nearestDecoy = (qx: number, qz: number) => {
    if (!decoys.length) return null;
    const v = findDecoy(qx, qz, 24);
    if (v < 0) return null;
    const l = decoys[Math.floor(v / 100000)]!;
    const p = project(l, v % 100000, qx, qz);
    return { d: p.d, side: p.side, fade: 1 - smoothstep(0.45, 0.95, p.t / l.n) };
  };
  const height = (qx: number, qz: number) => {
    const near = nearest(qx, qz, 32);
    if (!near || near.d > 28) return rawHeight(qx, qz);
    const k = smoothstep(5, 28, near.d);
    return lerp(pathY(near.s / STEP), rawHeight(qx, qz), k);
  };

  // 5. Piedras, matas, palmeras y casas, por cuadrantes. Nada sólido a menos de 6,5 m de la pista.
  const cache = new Map<number, Prop[]>();
  const props = (cx: number, cz: number): Prop[] => {
    const k = key(cx, cz);
    const hit = cache.get(k);
    if (hit) return hit;
    const r = mulberry32((seed * 31 + cx * 7919 + cz * 104729) >>> 0);
    const out: Prop[] = [];
    const put = (kind: PropKind, count: number, min: number, size: [number, number], solid: number, clump = 0) => {
      let c = Math.floor(count) + (r() < count % 1 ? 1 : 0);
      while (c-- > 0) {
        const bx = (cx + r()) * CHUNK, bz = (cz + r()) * CHUNK;
        for (let j = 0; j <= clump; j++) {
          const qx = bx + (j ? (r() - 0.5) * 16 : 0), qz = bz + (j ? (r() - 0.5) * 16 : 0);
          const sz = lerp(size[0], size[1], r() * r()), rot = r() * 6.283, tone = r();
          const nr = nearest(qx, qz, 32);
          const dc = nearestDecoy(qx, qz);
          if ((nr && nr.d < min + sz * solid) || (dc && dc.d < 4 + sz * solid)) continue;
          if (kind !== "palm" && sand(qx, qz) > 0.55 && r() < 0.85) continue;
          out.push({ kind, x: qx, z: qz, y: height(qx, qz), size: sz, rot, r: solid ? sz * solid : 0, tone });
        }
      }
    };
    put("rock", R.rocks * 0.45, 6.5, [0.5, 2.6], 0.75);
    put("rock", R.rocks * 0.55, 5, [0.14, 0.32], 0, 3);
    put("bush", R.bushes, 4.2, [0.7, 1.7], 0, 3);
    put("palm", R.palms, 7.5, [0.85, 1.35], 0.32, 2);
    put("tree", R.trees, 8, [0.8, 1.45], 0.32);
    cache.set(k, out);
    return out;
  };
  if (zone) {
    // Aldea de adobe a los lados de la zona de velocidad.
    for (let s = zone.from + 22; s < zone.to - 10; s += range(17, 25)) {
      for (const sd of [-1, 1]) {
        if (rnd() < 0.25) continue;
        const p = at(s), dist = range(13, 21), hx = p.x + Math.cos(p.h) * sd * dist, hz = p.z + Math.sin(p.h) * sd * dist;
        const size = range(2.6, 4.2);
        props(Math.floor(hx / CHUNK), Math.floor(hz / CHUNK)).push({ kind: "house", x: hx, z: hz, y: height(hx, hz), size, rot: p.h, r: size * 1.05, tone: rnd() });
      }
    }
  }

  return {
    stage, length, nodes, waypoints, decoys, zone, height, rawHeight, sand, nearest, nearestDecoy, props,
    path: { ...path, h: ph, y: py, off },
  };
}

/** Ángulo de salida respecto al de llegada, para dibujar la viñeta. */
export const exitAngle = (n: RoadNode) => angDiff(n.hOut, n.hIn);
