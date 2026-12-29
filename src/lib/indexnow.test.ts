import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { INDEXNOW_KEY, indexNowBody, urlsToSubmit } from "./indexnow";

const base = "https://www.acmmotorsport.com";
const all = [`${base}/`, `${base}/tienda`, `${base}/noticias/a`, `${base}/noticias/b`];
const articles = [
  { url: `${base}/noticias/a`, date: new Date("2027-01-04T10:00:00+01:00") },
  { url: `${base}/noticias/b`, date: new Date("2026-11-01"), updated: new Date("2027-01-02T09:00:00+01:00") },
  { url: `${base}/noticias/c`, date: new Date("2026-10-01") },
];
const pricePages = [`${base}/`, `${base}/tienda`];

describe("IndexNow", () => {
  it("la clave está publicada en /<clave>.txt", () => {
    expect(readFileSync(join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`), "utf8").trim()).toBe(INDEXNOW_KEY);
  });
  it("tras la caída manda la web entera, hasta el 31/12", () => {
    expect(urlsToSubmit({ now: new Date("2026-12-30T08:23:00+01:00"), all, articles, pricePages })).toEqual(all);
  });
  it("después, solo artículos de los últimos 3 días", () => {
    expect(urlsToSubmit({ now: new Date("2027-01-05T08:23:00+01:00"), all, articles, pricePages })).toEqual([`${base}/noticias/a`, `${base}/noticias/b`]);
    expect(urlsToSubmit({ now: new Date("2027-01-06T08:23:00+01:00"), all, articles, pricePages })).toEqual([`${base}/noticias/a`]);
    // El 7 termina el envío gratis de Reyes: también van las páginas con precio.
    expect(urlsToSubmit({ now: new Date("2027-01-07T08:23:00+01:00"), all, articles, pricePages })).toEqual([`${base}/noticias/a`, ...pricePages]);
  });
  it("y las páginas con precio el día que empieza o termina una campaña", () => {
    expect(urlsToSubmit({ now: new Date("2027-01-09T08:23:00+01:00"), all, articles: [], pricePages })).toEqual(pricePages);
    expect(urlsToSubmit({ now: new Date("2027-01-24T08:23:00+01:00"), all, articles: [], pricePages })).toEqual(pricePages);
    expect(urlsToSubmit({ now: new Date("2027-01-15T08:23:00+01:00"), all, articles: [], pricePages })).toEqual([]);
  });
  it("solo manda URLs de nuestro dominio", () => {
    const b = indexNowBody(base, [`${base}/tienda`, "https://otro.com/x"]);
    expect(b).toEqual({ host: "www.acmmotorsport.com", key: INDEXNOW_KEY, keyLocation: `${base}/${INDEXNOW_KEY}.txt`, urlList: [`${base}/tienda`] });
  });
});
