import { describe, expect, it } from "vitest";
import { buildCourse } from "./course";
import { madridDate, raceStages, stageById, stageOfDay, trainingStage } from "./stages";
import { autopilot, createSim, medalFor, penalty, step, targets, type Sim } from "./sim";

function drive(id: string, pace: number): Sim {
  const s = createSim(buildCourse(stageById(id)!));
  for (let i = 0; i < 60 * 600 && !s.finished; i++) step(s, autopilot(s, pace));
  return s;
}
const day = (i: number) => new Date(Date.UTC(2026, 11, 26 + i)).toISOString().slice(0, 10);
const debug = process.env.JUEGO_DEBUG;

describe("etapas del juego", () => {
  it("abre cada etapa en su día de Madrid y rellena los demás con entrenamiento", () => {
    expect(madridDate(new Date("2027-01-08T23:30:00Z"))).toBe("2027-01-09");
    expect(stageOfDay("2027-01-09").number).toBe(0);
    expect(stageOfDay("2027-01-12").to).toBe("Bouarfa");
    expect(stageOfDay("2027-01-17").kind).toBe("training");
    expect(stageOfDay("2027-01-24").kind).toBe("training");
    expect(stageById("e-2026-12-27")).toEqual(trainingStage("2026-12-27"));
    expect(stageById("x")).toBeNull();
  });

  it("es igual para todos y nunca se cruza consigo misma", () => {
    for (const st of raceStages) {
      const a = buildCourse(st), b = buildCourse(st);
      expect(a.nodes).toEqual(b.nodes);
      expect(a.nodes.length, st.id).toBeGreaterThan(8);
      expect(a.waypoints.length, st.id).toBeGreaterThanOrEqual(4);
      expect(a.nodes.filter((n) => n.offOut).length, st.id).toBe(st.offPiste);
      const p = a.path;
      for (let i = 0; i < p.n; i += 5) for (let j = i + 40; j < p.n; j += 5) {
        expect(Math.hypot(p.x[i]! - p.x[j]!, p.z[i]! - p.z[j]!)).toBeGreaterThan(30);
      }
    }
  });

  it("un buen piloto acaba todas las etapas sin penalizar y con medalla", () => {
    for (const id of [...raceStages.map((s) => s.id), ...Array.from({ length: 40 }, (_, i) => `e-${day(i)}`)]) {
      const s = drive(id, 1);
      if (debug) console.log(id, s.course.stage.theme, Math.round(s.course.length), "m", s.time.toFixed(1), "pen", penalty(s), "hits", s.hits, "wps", s.wps.length, "zone", !!s.course.zone, targets(s.course), medalFor(s.time, s.course));
      expect(s.finished, id).toBe(true);
      expect(penalty(s), id).toBe(0);
      expect(medalFor(s.time, s.course), id).not.toBeNull();
    }
  }, 60000);

  it("quien va tranquilo también llega", () => {
    for (const st of raceStages) {
      const s = drive(st.id, 0.55);
      if (debug) console.log("lento", st.id, s.time.toFixed(1), medalFor(s.time, s.course));
      expect(s.finished, st.id).toBe(true);
      expect(penalty(s), st.id).toBe(0);
    }
  }, 60000);

  it("saltarse los waypoints y correr en la aldea penaliza", () => {
    const s = createSim(buildCourse(stageById("2")!));
    const end = s.course.nodes[s.course.nodes.length - 1]!;
    s.x = end.x - Math.sin(end.hOut) * 5; s.z = end.z + Math.cos(end.hOut) * 5; s.yaw = end.hOut;
    for (let i = 0; i < 300 && !s.finished; i++) step(s, { steer: 0, gas: 1, brake: 0 });
    expect(s.finished).toBe(true);
    expect(penalty(s)).toBe(s.wps.length * 30);
  });
});
