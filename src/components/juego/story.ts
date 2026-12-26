/** Imagen 1080×1920 para historias, con la estética de los directos de ACM: foto de tu Pajero en la meta y el tiempo encima. */
export type StoryData = { kicker: string; stage: string; route: string; time: string; wps: string; medal: string; challenge: string; link: string };

const FAMILY = "ACM Barlow Condensed";
async function loadFont() {
  if (document.fonts.check(`italic 900 40px "${FAMILY}"`) && [...document.fonts].some((f) => f.family.includes(FAMILY))) return;
  const f = new FontFace(FAMILY, "url(/juego/barlow-condensed-900i.woff2)", { weight: "900", style: "italic" });
  document.fonts.add(await f.load());
}

export async function drawStory(photo: HTMLCanvasElement, d: StoryData): Promise<HTMLCanvasElement> {
  await loadFont().catch(() => {});
  const W = 1080, H = 1920, X = 80, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d")!;
  const font = (n: number) => `italic 900 ${n}px "${FAMILY}", "Arial Narrow", Arial, sans-serif`;
  const fit = (s: string, size: number, max: number) => { let n = size; c.font = font(n); while (c.measureText(s).width > max && n > 24) c.font = font((n -= 4)); return n; };
  /** Paralelogramo de la marca. */
  const slab = (x: number, y: number, w: number, h: number, color: string, k = 0.27) => { c.fillStyle = color; c.beginPath(); c.moveTo(x + h * k, y); c.lineTo(x + w + h * k, y); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fill(); };

  c.drawImage(photo, 0, 0, W, H);
  let g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, "rgba(10,26,68,.96)"); g.addColorStop(0.6, "rgba(10,26,68,.62)"); g.addColorStop(1, "rgba(10,26,68,0)");
  c.fillStyle = g; c.fillRect(0, 0, W, 1080);
  g = c.createLinearGradient(0, 1240, 0, H); g.addColorStop(0, "rgba(5,12,37,0)"); g.addColorStop(0.6, "rgba(5,12,37,.82)"); g.addColorStop(1, "rgba(5,12,37,.95)");
  c.fillStyle = g; c.fillRect(0, 1240, W, H - 1240);

  // Instagram tapa los 250 px de arriba y los 340 de abajo: ahí no va nada importante
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.font = font(46); const kw = c.measureText(d.kicker).width;
  slab(X, 262, kw + 44, 68, "#e3141e"); c.fillStyle = "#fff"; c.fillText(d.kicker, X + 30, 312);
  c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 18; c.shadowOffsetY = 5;
  c.fillStyle = "#fff"; fit(d.stage, 150, 900); c.fillText(d.stage, X, 470);
  c.fillStyle = "#e3141e"; const rs = fit(d.route, 104, 900); c.fillText(d.route, X, 480 + rs * 0.86);
  c.shadowColor = "transparent"; c.shadowBlur = 0; c.shadowOffsetY = 0;
  slab(X, 606, 86, 14, "#e3141e", 0.6); slab(X + 98, 606, 170, 14, "#f7c600", 0.6); slab(X + 280, 606, 86, 14, "#e3141e", 0.6);
  // Tiempo en placa amarilla
  const tn = fit(d.time, 230, d.medal ? 640 : 820), tw = c.measureText(d.time).width;
  slab(X, 652, tw + 90, tn * 0.92, "#f7c600", 0.2); c.fillStyle = "#050c25"; c.fillText(d.time, X + 44, 652 + tn * 0.79);
  if (d.medal) { c.font = "150px sans-serif"; c.fillText(d.medal, X + tw + 160, 652 + tn * 0.72); }
  let n = 58; c.font = `${n}px sans-serif`; while (c.measureText(d.wps).width > 900 && n > 20) c.font = `${(n -= 2)}px sans-serif`;
  c.fillText(d.wps, X, 652 + tn * 0.92 + 88);

  c.textAlign = "center"; c.fillStyle = "#fff"; fit(d.challenge, 130, 880); c.fillText(d.challenge, W / 2, 1480);
  // La dirección va escrita; debajo queda hueco para el sticker de enlace
  c.fillStyle = "#f7c600"; fit(d.link, 58, 820); c.fillText(d.link, W / 2, 1552);
  return cv;
}
