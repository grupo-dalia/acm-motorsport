import { describe, expect, it } from "vitest";
import { buildCourse } from "./course";
import { cleanName, minimumTenths, rankedStage, validName } from "./ranking";
import { autopilot, createSim, step } from "./sim";
import { raceStages } from "./stages";

describe("ranking del juego", () => {
  it("limpia y filtra las iniciales", () => {
    expect(cleanName("ñu-7!")).toBe("NU7");
    expect(validName("ACM")).toBe(true);
    expect(validName("AC")).toBe(false);
    expect(validName("KKK")).toBe(false);
  });
  it("solo admite etapas abiertas y entrenamientos recientes", () => {
    expect(rankedStage("2", "2027-01-11")).toBeNull();
    expect(rankedStage("2", "2027-01-12")?.number).toBe(2);
    expect(rankedStage("e-2026-12-26", "2026-12-27")).not.toBeNull();
    expect(rankedStage("e-2026-12-24", "2026-12-27")).toBeNull();
  });
  it("no rechaza el tiempo de un piloto perfecto", () => {
    for (const st of raceStages) {
      const c = buildCourse(st), s = createSim(c);
      while (!s.finished && s.time < 600) step(s, autopilot(s, 1.25));
      expect(s.time * 10, st.id).toBeGreaterThan(minimumTenths(c.length));
    }
  }, 60000);
});
