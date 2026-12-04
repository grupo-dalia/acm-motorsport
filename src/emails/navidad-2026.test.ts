import { describe, expect, it } from "vitest";
import { navidad2026 } from "./navidad-2026";

describe("correo de Navidad", () => {
  it("lleva el enlace de baja de cada persona y el texto de su público", () => {
    const club = navidad2026.html("club", "https://x.test/baja?e=a");
    expect(club).toContain('href="https://x.test/baja?e=a"');
    expect(club).toContain("PARA EL CLUB ACM");
    expect(club).toContain("REYES10");
    expect(club).not.toMatch(/\$\{|\{\{\{/);
    expect(navidad2026.html("clientes", "u")).toContain("compraste en la tienda");
    expect(navidad2026.text("club", "u")).toContain("Darte de baja: u");
  });
});
