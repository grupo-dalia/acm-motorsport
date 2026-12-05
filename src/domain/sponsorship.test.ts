import { describe, expect, it } from "vitest";
import { chargeCents, contributionInput, newReference, progress, wallName, type SpPackage } from "./sponsorship";

const pkg = (id: string, over: Partial<SpPackage> = {}): SpPackage => ({ id, seasonId: "2027", position: 1, priceCents: 1000, minCents: null, directCheckout: true, physical: false, slotsTotal: null, active: true, i18n: {}, ...over });
const packages = [pkg("aficionado"), pkg("amigo", { priceCents: 5000 }), pkg("oro", { priceCents: 100000, directCheckout: false }), pkg("off", { active: false })];

describe("chargeCents", () => {
  it("cobra el precio del paquete del servidor, no el del navegador", () => {
    expect(chargeCents({ packageId: "amigo", customCents: 1 }, packages)).toEqual({ cents: 5000, packageId: "amigo" });
  });
  it("no deja pagar en la web paquetes bajo consulta, inactivos o inexistentes", () => {
    expect(chargeCents({ packageId: "oro", customCents: null }, packages)).toBeNull();
    expect(chargeCents({ packageId: "off", customCents: null }, packages)).toBeNull();
    expect(chargeCents({ packageId: "nope", customCents: null }, packages)).toBeNull();
  });
  it("importe libre entre 10 € y el máximo", () => {
    expect(chargeCents({ packageId: null, customCents: 1500 }, packages)).toEqual({ cents: 1500, packageId: null });
    expect(chargeCents({ packageId: null, customCents: 999 }, packages)).toBeNull();
    expect(chargeCents({ packageId: null, customCents: 10_000_000 }, packages)).toBeNull();
  });
});

describe("contributionInput", () => {
  const base = { packageId: "aficionado", customCents: null, party: "person", name: "Ana López", email: "ANA@test.com ", company: null, taxId: null, country: "es", wantsInvoice: false, display: "name", publicName: null, publishConsent: true, acceptTerms: true, marketing: false, lang: "es" };
  it("normaliza correo y país", () => {
    const r = contributionInput.parse(base);
    expect(r.email).toBe("ana@test.com");
    expect(r.country).toBe("ES");
  });
  it("empresa necesita nombre y NIF; publicar necesita permiso; hay que aceptar condiciones", () => {
    expect(contributionInput.safeParse({ ...base, party: "company" }).success).toBe(false);
    expect(contributionInput.safeParse({ ...base, publishConsent: false }).success).toBe(false);
    expect(contributionInput.safeParse({ ...base, display: "anonymous", publishConsent: false }).success).toBe(true);
    expect(contributionInput.safeParse({ ...base, acceptTerms: false }).success).toBe(false);
  });
});

describe("wallName y progress", () => {
  it("nunca publica sin permiso ni a los anónimos; recorta apellidos", () => {
    expect(wallName({ display: "name", publicName: null, name: "Ana López García", company: null, publishConsent: true })).toBe("Ana López");
    expect(wallName({ display: "anonymous", publicName: "X", name: "Ana", company: null, publishConsent: true })).toBeNull();
    expect(wallName({ display: "name", publicName: null, name: "Ana", company: null, publishConsent: false })).toBeNull();
  });
  it("solo suma lo pagado de verdad y oculta el objetivo hasta publicarlo", () => {
    const rows = [
      { status: "paid", mode: "live", amountCents: 1000, kind: "money" },
      { status: "paid", mode: "test", amountCents: 9999, kind: "money" },
      { status: "pending_payment", mode: "live", amountCents: 5000, kind: "money" },
      { status: "refunded", mode: "live", amountCents: 2500, kind: "money" },
      { status: "paid", mode: "manual", amountCents: 50000, kind: "money" },
    ];
    expect(progress(rows, 2_000_000, false)).toEqual({ raisedCents: 51000, supporters: 2, targetCents: null, percent: null });
    expect(progress(rows, 2_000_000, true).percent).toBe(2.6);
  });
  it("referencias con formato fijo", () => {
    expect(newReference(() => 0)).toBe("SP-22222222");
    expect(newReference()).toMatch(/^SP-[2-9A-Z]{8}$/);
  });
});
