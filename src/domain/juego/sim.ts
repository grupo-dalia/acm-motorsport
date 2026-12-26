import { angDiff, clamp, lerp, toCap } from "./random";
import { CHUNK, STEP, type Course } from "./course";

/** Conducción y reglas, sin gráficos ni DOM. Paso fijo de 1/60 s: mismo comportamiento en cualquier pantalla. */
export const DT = 1 / 60;
export const PENALTY = { waypoint: 30, reset: 15 };
export const WP_ARROW = 130;

export type Input = { steer: number; gas: number; brake: number };
export type SimEvent =
  | { type: "wp"; index: number }
  | { type: "missed"; index: number }
  | { type: "hit"; force: number }
  | { type: "crash" }
  | { type: "speeding" }
  | { type: "node"; index: number }
  | { type: "lost" }
  | { type: "reset" }
  | { type: "finish" };
export type WpState = "pending" | "ok" | "missed";

export type Sim = {
  course: Course;
  x: number; y: number; z: number;
  yaw: number; pitch: number; roll: number;
  vx: number; vz: number; vy: number;
  speed: number; slip: number; steer: number;
  air: boolean; surface: "road" | "ground" | "sand";
  time: number; trip: number; progress: number;
  node: number;
  wps: WpState[];
  speedingTime: number; resets: number; hits: number;
  /** Seguidos fuera de ruta. */
  astray: number;
  finished: boolean;
  events: SimEvent[];
  groundY: number;
};

const L = 1.35, W = 0.74;

export function createSim(course: Course): Sim {
  const s: Sim = {
    course, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, vx: 0, vz: 0, vy: 0, speed: 0, slip: 0, steer: 0,
    air: false, surface: "road", time: 0, trip: 0, progress: 0, node: 0,
    wps: course.waypoints.map(() => "pending"), speedingTime: 0, resets: 0, hits: 0, astray: 0, finished: false, events: [], groundY: 0,
  };
  place(s, 0);
  return s;
}

function place(s: Sim, dist: number) {
  const p = s.course.path, i = clamp(Math.round(dist / STEP), 0, p.n - 1);
  s.x = p.x[i]!; s.z = p.z[i]!; s.yaw = p.h[i]!;
  s.vx = s.vz = s.vy = s.speed = s.slip = 0;
  const w = wheels(s);
  s.y = s.groundY = w.y; s.pitch = w.pitch; s.roll = w.roll;
}

function wheels(s: Sim) {
  const fx = Math.sin(s.yaw), fz = -Math.cos(s.yaw), rx = -fz, rz = fx, h = s.course.height;
  const fl = h(s.x + fx * L - rx * W, s.z + fz * L - rz * W), fr = h(s.x + fx * L + rx * W, s.z + fz * L + rz * W);
  const bl = h(s.x - fx * L - rx * W, s.z - fz * L - rz * W), br = h(s.x - fx * L + rx * W, s.z - fz * L + rz * W);
  return { y: (fl + fr + bl + br) / 4, pitch: Math.atan2((fl + fr - bl - br) / 2, 2 * L), roll: Math.atan2((fl + bl - fr - br) / 2, 2 * W) };
}

/** Vuelve al último punto bueno de la ruta. Cuesta tiempo. */
export function resetToRoute(s: Sim) {
  if (s.finished) return;
  s.resets++;
  s.astray = 0;
  place(s, s.progress);
  s.trip = s.progress;
  s.events.push({ type: "reset" });
}

export const penalty = (s: Sim) =>
  s.wps.filter((w) => w === "missed").length * PENALTY.waypoint + s.resets * PENALTY.reset + Math.ceil(s.speedingTime * 2);

export function step(s: Sim, input: Input) {
  const c = s.course;
  if (!s.finished) s.time += DT;
  const gas = s.finished ? 0 : clamp(input.gas, 0, 1), brake = s.finished ? 0.7 : clamp(input.brake, 0, 1);
  s.steer = lerp(s.steer, clamp(input.steer, -1, 1), 0.2);

  // Superficie
  const near = c.nearest(s.x, s.z, 96);
  const dec = c.nearestDecoy(s.x, s.z);
  const onRoad = (!!near && near.d < 4.6 && near.off < 0.6) || (!!dec && dec.d < 3.8 && dec.fade > 0.3);
  const sand = onRoad ? 0 : c.sand(s.x, s.z);
  s.surface = onRoad ? "road" : sand > 0.5 ? "sand" : "ground";
  const vmax = onRoad ? 36 : lerp(27, 24, sand), grip = onRoad ? 5.5 : lerp(4.2, 3.1, sand), aLat = onRoad ? 12.5 : lerp(10, 8.6, sand);

  // Velocidad en ejes del coche
  let fx = Math.sin(s.yaw), fz = -Math.cos(s.yaw);
  let vf = s.vx * fx + s.vz * fz;
  if (!s.air) {
    const av = Math.abs(vf);
    const yawRate = s.steer * Math.min(av / 7, 1.75, aLat / Math.max(av, 1)) * (vf < 0 ? -1 : 1);
    s.yaw += yawRate * DT;
    fx = Math.sin(s.yaw); fz = -Math.cos(s.yaw);
  }
  vf = s.vx * fx + s.vz * fz;
  let vl = s.vx * -fz + s.vz * fx;
  if (!s.air) {
    if (gas > 0) vf += 8.2 * gas * Math.max(0, 1 - Math.max(vf, 0) / vmax) * DT;
    if (brake > 0) vf = vf > 0.4 ? Math.max(0, vf - 13 * brake * DT) : s.finished ? 0 : Math.max(-6, vf - 5 * brake * DT);
    vf -= vf * (gas > 0 ? 0.02 : 0.32) * DT;
    if (vf > vmax) vf -= (vf - vmax) * 1.4 * DT;
    vf -= 5.4 * Math.sin(s.pitch) * DT * (Math.abs(vf) < 0.6 && !gas ? 0 : 1);
    const keep = Math.exp(-grip * DT);
    vf += Math.abs(vl) * (1 - keep) * 0.35 * Math.sign(vf);
    vl *= keep;
  }
  s.vx = fx * vf - fz * vl; s.vz = fz * vf + fx * vl;
  const ox = s.x, oz = s.z;
  s.x += s.vx * DT; s.z += s.vz * DT;

  // Choques con piedras, palmeras y casas
  const cx = Math.floor(s.x / CHUNK), cz = Math.floor(s.z / CHUNK);
  for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) {
    for (const p of c.props(a, b)) {
      if (!p.r) continue;
      const dx = s.x - p.x, dz = s.z - p.z, rr = p.r + 0.95;
      if (Math.abs(dx) > rr || Math.abs(dz) > rr) continue;
      const d = Math.hypot(dx, dz);
      if (d >= rr || d < 1e-4) continue;
      const nx = dx / d, nz = dz / d, vn = s.vx * nx + s.vz * nz;
      s.x = p.x + nx * rr; s.z = p.z + nz * rr;
      if (vn < 0) {
        s.vx -= vn * nx * 1.25; s.vz -= vn * nz * 1.25;
        if (vn < -5) { s.vx *= 0.5; s.vz *= 0.5; s.hits++; s.events.push({ type: "crash" }); }
      }
    }
  }
  s.speed = Math.hypot(s.vx, s.vz) * (vf < 0 ? -1 : 1);
  s.slip = Math.abs(vl);
  s.trip += Math.hypot(s.x - ox, s.z - oz);

  // Suspensión: vuela si el suelo se va, y al caer fuerte se nota
  const w = wheels(s);
  const gv = (w.y - s.groundY) / DT;
  s.groundY = w.y;
  s.vy -= 13 * DT;
  s.y += s.vy * DT;
  if (s.y <= w.y + 0.02) {
    const impact = gv - s.vy;
    if (impact > 7.5) {
      const k = clamp((impact - 7.5) * 0.09, 0.05, 0.6);
      s.vx *= 1 - k; s.vz *= 1 - k; s.hits++;
      s.events.push({ type: "hit", force: k });
    }
    s.y = w.y; s.vy = clamp(gv, -30, 9); s.air = false;
  } else s.air = s.y > w.y + 0.12;
  const f = s.air ? 0.02 : 0.24;
  s.pitch = lerp(s.pitch, w.pitch, f); s.roll = lerp(s.roll, w.roll, f);

  if (s.finished) return;

  // Ruta: se avanza al pasar cerca del trazado, aunque se llegue atajando
  if (near && near.d < (near.off > 0.5 ? 60 : 16) && near.s > s.progress) s.progress = Math.min(near.s, c.length);
  let n = s.node;
  while (n < c.nodes.length - 1 && c.nodes[n]!.s + 12 < s.progress) n++;
  if (n !== s.node) { s.node = n; s.events.push({ type: "node", index: n }); }
  if (!near || near.d > 75) { s.astray += DT; if (Math.abs(s.astray - 3) < DT / 2) s.events.push({ type: "lost" }); } else s.astray = 0;

  c.waypoints.forEach((q, i) => {
    if (s.wps[i] !== "pending") return;
    if (Math.hypot(q.x - s.x, q.z - s.z) < q.r) {
      s.wps[i] = "ok";
      s.trip = near && near.d < q.r ? near.s : q.s; // el parcial se cuadra en cada waypoint
      s.events.push({ type: "wp", index: i });
    } else if (s.progress > q.s + 90) {
      s.wps[i] = "missed";
      s.events.push({ type: "missed", index: i });
    }
  });

  if (c.zone && s.progress > c.zone.from && s.progress < c.zone.to && s.speed * 3.6 > c.zone.limitKmh + 5) {
    if (s.speedingTime === 0) s.events.push({ type: "speeding" });
    s.speedingTime += DT;
  }

  const e = c.nodes[c.nodes.length - 1]!;
  const ahead = (s.x - e.x) * Math.sin(e.hOut) - (s.z - e.z) * Math.cos(e.hOut);
  if (ahead > 0 && Math.hypot(s.x - e.x, s.z - e.z) < 24) {
    s.finished = true;
    s.wps.forEach((q, i) => { if (q === "pending") { s.wps[i] = "missed"; } });
    s.events.push({ type: "finish" });
  }
}

/** Waypoint que toca y su flecha: solo aparece cerca, como en carrera. */
export function waypointHint(s: Sim) {
  const i = s.wps.indexOf("pending");
  const last = s.course.nodes[s.course.nodes.length - 1]!;
  const q = i >= 0 ? s.course.waypoints[i]! : last;
  const dx = q.x - s.x, dz = q.z - s.z, d = Math.hypot(dx, dz);
  return d > WP_ARROW ? null : { distance: d, angle: angDiff(Math.atan2(dx, -dz), s.yaw), finish: i < 0 };
}

export const heading = (s: Sim) => toCap(s.yaw);

export type Medal = "gold" | "silver" | "bronze" | null;
/** Tiempos de referencia según la longitud de la etapa. */
export function targets(c: Course) {
  const base = c.length / 17.5 + (c.zone ? 6 : 0);
  return { gold: Math.round(base), silver: Math.round(base * 1.22), bronze: Math.round(base * 1.6) };
}
export function medalFor(total: number, c: Course): Medal {
  const t = targets(c);
  return total <= t.gold ? "gold" : total <= t.silver ? "silver" : total <= t.bronze ? "bronze" : null;
}

/** Piloto automático: sirve para probar que todas las etapas se pueden acabar. `pace` 0-1. */
export function autopilot(s: Sim, pace = 1): Input {
  const c = s.course, p = c.path;
  const near = c.nearest(s.x, s.z, 96);
  const here = near ? near.s : s.progress, v = Math.abs(s.speed);
  const i = clamp(Math.round((here + 7 + v * 0.5) / STEP), 0, p.n - 1);
  const want = Math.atan2(p.x[i]! - s.x, -(p.z[i]! - s.z));
  const err = angDiff(want, s.yaw);
  let vt = 33 * pace;
  for (let a = 0; a < 90; a += 8) {
    const j = clamp(Math.round((here + a) / STEP), 0, p.n - 6);
    const curve = Math.abs(angDiff(p.h[j + 5]!, p.h[j]!)) / (5 * STEP);
    const vc = Math.sqrt((7.5 * pace) / Math.max(curve, 0.002));
    vt = Math.min(vt, Math.sqrt(vc * vc + 2 * 8 * a));
  }
  for (const q of c.nodes) if (q.danger && q.s > here - 8 && q.s < here + 80) {
    const vd = [0, 22, 14, 10][q.danger]!;
    vt = Math.min(vt, Math.sqrt(vd * vd + 2 * 8 * Math.max(0, q.s - 9 - here)));
  }
  if (c.zone && here > c.zone.from - 40 && here < c.zone.to) vt = Math.min(vt, 13.5);
  return { steer: clamp(err * 2.4, -1, 1), gas: v < vt ? 1 : 0, brake: v > vt + 1.5 ? 1 : 0 };
}
