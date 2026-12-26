import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { CHUNK, type Course, type Prop, type PropKind } from "@/domain/juego/course";
import { cellHash, clamp, lerp, mulberry32, noise2, smoothstep } from "@/domain/juego/random";
import type { Sim } from "@/domain/juego/sim";
import { looks } from "./look";
import { buildPajero } from "./pajero";

/** Todo lo que se ve. Los gráficos se construyen al cargar la etapa, así que conduciendo no hay tirones. */
const VIEW = 5; // cuadrantes a la vista
const MAX_DUST = 260;

const colored = (g: THREE.BufferGeometry, color: string, jitter = 0, seed = 1) => {
  const q = g.index ? g.toNonIndexed() : g;
  q.deleteAttribute("uv");
  const c = new THREE.Color(color), n = q.getAttribute("position").count, a = new Float32Array(n * 3), r = mulberry32(seed);
  for (let i = 0; i < n; i += 3) {
    const k = 1 + (r() - 0.5) * jitter;
    for (let j = 0; j < 3; j++) { a[(i + j) * 3] = c.r * k; a[(i + j) * 3 + 1] = c.g * k; a[(i + j) * 3 + 2] = c.b * k; }
  }
  q.setAttribute("color", new THREE.BufferAttribute(a, 3));
  q.computeVertexNormals();
  return q;
};
const jag = (g: THREE.BufferGeometry, amt: number, seed: number) => {
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + (cellHash(Math.round(x * 50), Math.round(y * 50) * 31 + Math.round(z * 50), seed) - 0.5) * amt;
    p.setXYZ(i, x * k, y * k, z * k);
  }
  return g;
};

function propGeometries(look: (typeof looks)["algarve"]): Record<Exclude<PropKind, "cairn">, THREE.BufferGeometry> {
  const rock = colored(jag(new THREE.IcosahedronGeometry(1, 1), 0.5, 3).scale(1, 0.72, 0.9).translate(0, 0.3, 0), look.rock, 0.3);
  // Mata de esparto: hojas finas abiertas en abanico
  const blades: THREE.BufferGeometry[] = [];
  const r = mulberry32(9);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * 6.283 + r() * 0.4, lean = 0.35 + r() * 0.75, h = 0.7 + r() * 0.55;
    blades.push(colored(new THREE.ConeGeometry(0.12, h, 3).translate(0, h / 2, 0).rotateX(lean).rotateY(a), look.bush, 0.5, i + 1));
  }
  const bush = mergeGeometries(blades);
  const bn = bush.getAttribute("normal"); // luz de suelo: a contraluz no se quedan negras
  for (let i = 0; i < bn.count; i++) bn.setXYZ(i, bn.getX(i) * 0.3, 1, bn.getZ(i) * 0.3);
  // Palmera: tronco algo torcido y palmas dobladas
  const palmParts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i++) palmParts.push(colored(new THREE.CylinderGeometry(0.17, 0.23, 1.32, 6).translate(Math.sin(i * 0.4) * 0.22, 0.6 + i * 1.25, 0), "#7d6246", 0.3, i + 2));
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4, up = i % 2 ? 0.5 : 0.05, pos: number[] = [];
    const pt = (t: number, w: number) => { const x = t * 2.7, y = up * t * 2 - t * t * 2.1; return [x, y, w * (1 - t * 0.8) * 0.42]; };
    for (let j = 0; j < 4; j++) {
      const t0 = j / 4, t1 = (j + 1) / 4, m0 = pt(t0, 0), m1 = pt(t1, 0);
      for (const s of [-1, 1]) {
        const e0 = pt(t0, s), e1 = pt(t1, s); e0[1]! -= 0.16; e1[1]! -= 0.16;
        pos.push(...m0, ...e0, ...e1, ...m0, ...e1, ...m1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    palmParts.push(colored(g.rotateY(a).translate(Math.sin(2) * 0.22, 6.15, 0), look.leaf, 0.4, i + 5));
  }
  const palm = mergeGeometries(palmParts);
  const tree = mergeGeometries([
    colored(new THREE.CylinderGeometry(0.16, 0.26, 2.2, 6).translate(0, 1.1, 0), "#5e4a38", 0.2),
    colored(jag(new THREE.IcosahedronGeometry(1.7, 1), 0.35, 5).scale(1.15, 0.72, 1.1).translate(0.1, 3.0, 0), look.leaf, 0.35, 3),
    colored(jag(new THREE.IcosahedronGeometry(1.1, 1), 0.35, 8).scale(1.1, 0.75, 1).translate(-0.9, 2.5, 0.6), look.leaf, 0.35, 4),
  ]);
  const adobe = "#c08a60", dark = "#4a3326";
  const house = mergeGeometries([
    colored(new THREE.BoxGeometry(2, 1.5, 1.7).translate(0, 0.55, 0), adobe, 0.05),
    colored(new THREE.BoxGeometry(2.08, 0.1, 1.78).translate(0, 1.32, 0), "#a87750", 0.05),
    colored(new THREE.BoxGeometry(0.8, 0.8, 0.9).translate(0.6, 1.55, 0.3), "#b98259", 0.05),
    ...[-1, 1].flatMap((s) => [
      colored(new THREE.BoxGeometry(0.03, 0.62, 0.32).translate(s * 1.005, 0.32, 0.25), dark, 0.05),
      colored(new THREE.BoxGeometry(0.03, 0.2, 0.2).translate(s * 1.005, 0.72, -0.45), dark, 0.05),
    ]),
  ]);
  return { rock, bush, palm, tree, house };
}

const terrainVert = /* glsl */ `
  attribute vec3 color; attribute vec4 aWay; attribute float aSand;
  varying vec3 vC; varying vec3 vN; varying vec3 vP; varying vec4 vWay; varying float vSand; varying float vD;
  void main(){
    vC = color; vN = normal; vWay = aWay; vSand = aSand; vP = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = length(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const terrainFrag = /* glsl */ `
  precision highp float;
  uniform vec3 uRoad; uniform vec3 uSun; uniform vec3 uSunDir; uniform vec3 uAmb; uniform vec3 uFog; uniform float uDensity; uniform vec4 uCar; uniform float uCarH; uniform vec2 uWind;
  varying vec3 vC; varying vec3 vN; varying vec3 vP; varying vec4 vWay; varying float vSand; varying float vD;
  float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
  // Pista: firme claro, dos roderas marcadas y borde irregular
  float way(float side, float edge){ return 1.0 - smoothstep(2.5, 3.7, abs(side) + edge); }
  float ruts(float side, float n){ float a = abs(abs(side) - 0.85); return (1.0 - smoothstep(0.16, 0.52, a + n * 0.18)); }
  // Sombra del coche: rectángulo blando, desplazado
  float carShade(vec2 o){
    vec2 q = vP.xz - uCar.xy - o;
    vec2 l = vec2(q.x * uCar.w + q.y * uCar.z, -q.x * uCar.z + q.y * uCar.w);
    vec2 b = abs(l) - vec2(0.76, 2.1);
    return 1.0 - smoothstep(-0.25, 0.35 + uCarH * 0.6, length(max(b, 0.0)) + min(max(b.x, b.y), 0.0));
  }
  void main(){
    float near = 1.0 - smoothstep(25.0, 130.0, vD);
    float mid = 1.0 - smoothstep(90.0, 320.0, vD);
    float n1 = vn(vP.xz * 0.55), n2 = vn(vP.xz * 3.1), n3 = vn(vP.xz * 11.0);
    vec3 n = normalize(vN);
    vec3 col = vC * (1.0 + (n1 - 0.5) * 0.22 * mid + (n2 - 0.5) * 0.16 * near + (n3 - 0.5) * 0.14 * near);
    // Piedrecilla en el firme, ondas de viento en la arena
    col *= 1.0 - 0.32 * near * (1.0 - vSand) * smoothstep(0.80, 0.90, n3) ;
    float w = dot(vP.xz, uWind) * 5.2 + n1 * 5.0 + n2 * 1.4;
    float ripple = sin(w) * vSand * near;
    n = normalize(n + vec3(uWind.x, 0.0, uWind.y) * cos(w) * 0.16 * vSand * near);
    float e = (n1 - 0.5) * 1.6 + (n2 - 0.5) * 0.7;
    float r1 = way(vWay.x, e) * vWay.y, r2 = way(vWay.z, e) * vWay.w * 0.92;
    float r = max(r1, r2);
    float rt = max(ruts(vWay.x, n2) * vWay.y * step(abs(vWay.x), 3.0), ruts(vWay.z, n2) * vWay.w * step(abs(vWay.z), 3.0));
    vec3 road = uRoad * (0.95 + (n2 - 0.5) * 0.18 * near + (n1 - 0.5) * 0.12);
    road *= 1.0 - rt * 0.26 * mid;
    col = mix(col, road, r * 0.86);
    col *= 1.0 + ripple * 0.05;
    float dif = max(dot(n, uSunDir), 0.0);
    vec2 away = -uSunDir.xz / max(uSunDir.y, 0.35);
    float sh = max(carShade(away * uCarH), max(carShade(away * (0.45 + uCarH)), carShade(away * (0.95 + uCarH)) * 0.85));
    dif *= 1.0 - sh * 0.9;
    vec3 lit = col * (uAmb * (0.8 + 0.2 * n.y) * (1.0 - sh * 0.35) + uSun * dif);
    float f = 1.0 - exp(-uDensity * uDensity * vD * vD);
    gl_FragColor = vec4(mix(lit, uFog, f), 1.0);
    #include <colorspace_fragment>
  }`;

export class GameView {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(60, 1, 0.3, 1600);
  private chunks = new Map<string, THREE.Mesh>();
  private terrain: THREE.ShaderMaterial;
  private sky: THREE.Group;
  private car = buildPajero();
  private inst: Record<string, THREE.InstancedMesh> = {};
  private shadows: THREE.InstancedMesh;
  private propAt = new THREE.Vector2(1e9, 1e9);
  private look;
  private dust!: THREE.Points;
  private dustData = Array.from({ length: MAX_DUST }, () => ({ x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0, age: 9, life: 1, size: 1 }));
  private dustNext = 0;
  private camYaw: number; private camPos = new THREE.Vector3(); private shake = 0; private first = true;
  private spin = 0; private bob = 0; private bobV = 0; private lastVy = 0;
  private dpr: number; private slow = 0; private frames = 0;
  private dirty = true; private sizeW = 0; private sizeH = 0; private sizeDpr = 0;

  constructor(private canvas: HTMLCanvasElement, private course: Course) {
    const look = (this.look = looks[course.stage.theme]);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.camYaw = course.path.h[0]!;
    const alt = (look.sunAlt * Math.PI) / 180, az = (look.sunAz * Math.PI) / 180;
    const sunDir = new THREE.Vector3(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt));
    const fog = new THREE.Color(look.haze), sun = new THREE.Color(look.sun);
    this.scene.fog = new THREE.FogExp2(fog, look.density);
    this.scene.background = fog;
    const dl = new THREE.DirectionalLight(sun, look.sunPower * 1.7);
    dl.position.copy(sunDir).multiplyScalar(100);
    this.scene.add(dl, new THREE.HemisphereLight(look.skyLow, look.ground, look.ambient * 2.6));

    this.terrain = new THREE.ShaderMaterial({
      vertexShader: terrainVert, fragmentShader: terrainFrag,
      uniforms: {
        uRoad: { value: new THREE.Color(look.road) }, uSun: { value: sun.clone().multiplyScalar(look.sunPower * 0.62) }, uSunDir: { value: sunDir },
        uAmb: { value: new THREE.Color(look.skyLow).multiplyScalar(look.ambient * 0.82) }, uFog: { value: fog }, uDensity: { value: look.density },
        uCar: { value: new THREE.Vector4() }, uCarH: { value: 0 }, uWind: { value: new THREE.Vector2(Math.cos(course.stage.seed % 100000), Math.sin(course.stage.seed % 100000)) },
      },
    });
    this.sky = this.buildSky(sunDir);
    this.scene.add(this.sky, this.car.root);

    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const geos = propGeometries(look), caps = { rock: 1500, bush: 4200, palm: 260, tree: 420, house: 40 };
    for (const k of Object.keys(geos) as (keyof typeof geos)[]) {
      const m = new THREE.InstancedMesh(geos[k], mat, caps[k]);
      m.frustumCulled = false; m.count = 0;
      m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(caps[k] * 3).fill(1), 3);
      this.inst[k] = m; this.scene.add(m);
    }
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const c2 = cv.getContext("2d")!, gr = c2.createRadialGradient(32, 32, 4, 32, 32, 32);
    gr.addColorStop(0, "rgba(20,12,8,.55)"); gr.addColorStop(0.6, "rgba(20,12,8,.32)"); gr.addColorStop(1, "rgba(20,12,8,0)");
    c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64);
    this.shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), 1200);
    this.shadows.frustumCulled = false; this.shadows.renderOrder = 1; this.scene.add(this.shadows);
    this.buildDust();
    this.buildSigns();
    this.resize();
  }

  /** Construye la etapa a trozos para poder enseñar el progreso. */
  async build(onProgress: (p: number) => void, alive: () => boolean) {
    const p = this.course.path, list = new Map<string, [number, number, number]>();
    for (let i = 0; i < p.n; i += 10) {
      const cx = Math.floor(p.x[i]! / CHUNK), cz = Math.floor(p.z[i]! / CHUNK);
      for (let a = -VIEW; a <= VIEW; a++) for (let b = -VIEW; b <= VIEW; b++) {
        if (a * a + b * b > VIEW * VIEW + 1) continue;
        const k = `${cx + a},${cz + b}`, ring = Math.max(Math.abs(a), Math.abs(b)), old = list.get(k);
        if (!old || old[2] > ring) list.set(k, [cx + a, cz + b, ring]);
      }
    }
    let t = performance.now(), done = 0;
    for (const [cx, cz, ring] of list.values()) {
      this.chunk(cx, cz, ring);
      if (ring <= 3) this.course.props(cx, cz);
      done++;
      if (performance.now() - t > 30) {
        onProgress(done / list.size);
        await new Promise((r) => setTimeout(r, 0));
        if (!alive()) return;
        t = performance.now();
      }
    }
    onProgress(1);
  }

  private chunk(cx: number, cz: number, ring: number) {
    const key = `${cx},${cz}`;
    if (this.chunks.has(key)) return;
    const c = this.course, look = this.look, n = ring <= 1 ? 32 : ring <= 2 ? 16 : 8, st = CHUNK / n, w = n + 3;
    const H = new Float32Array(w * w), pos = new Float32Array(w * w * 3), nor = new Float32Array(w * w * 3), col = new Float32Array(w * w * 3), way = new Float32Array(w * w * 4), snd = new Float32Array(w * w);
    const x0 = cx * CHUNK, z0 = cz * CHUNK, seed = c.stage.seed % 1000;
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) H[j * w + i] = c.height(x0 + (i - 1) * st, z0 + (j - 1) * st);
    const g1 = new THREE.Color(look.ground), g2 = new THREE.Color(look.ground2), rk = new THREE.Color(look.rock), sd = new THREE.Color(look.sand), out = new THREE.Color();
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
      const v = j * w + i, x = x0 + (i - 1) * st, z = z0 + (j - 1) * st;
      const edge = i === 0 || j === 0 || i === w - 1 || j === w - 1;
      const il = Math.max(i - 1, 0), ir = Math.min(i + 1, w - 1), jl = Math.max(j - 1, 0), jr = Math.min(j + 1, w - 1);
      const dx = (H[j * w + ir]! - H[j * w + il]!) / ((ir - il) * st), dz = (H[jr * w + i]! - H[jl * w + i]!) / ((jr - jl) * st);
      const inv = 1 / Math.hypot(dx, 1, dz);
      nor.set([-dx * inv, inv, -dz * inv], v * 3);
      const px = clamp(x, x0, x0 + CHUNK), pz = clamp(z, z0, z0 + CHUNK);
      // El borde baja como una falda para tapar las juntas entre cuadrantes
      pos.set([px, edge ? H[clamp(j, 1, w - 2) * w + clamp(i, 1, w - 2)]! - 5 : H[v]!, pz], v * 3);
      const s = c.sand(x, z), steep = 1 - inv;
      out.copy(g1).lerp(g2, smoothstep(-0.35, 0.45, noise2(x / 58, z / 58, seed) + noise2(x / 17, z / 17, seed + 4) * 0.35));
      out.lerp(rk, smoothstep(0.035, 0.16, steep) * 0.8 * (1 - s)).lerp(sd, s);
      col.set([out.r, out.g, out.b], v * 3);
      snd[v] = s;
      const nr = ring <= 2 ? c.nearest(x, z, 32) : null, dc = ring <= 2 ? c.nearestDecoy(x, z) : null, lim = st > 5 ? 18 : 12;
      way.set([nr ? nr.side : 50, nr && nr.d < lim ? 1 - nr.off : 0, dc ? dc.side : 50, dc && dc.d < lim ? dc.fade : 0], v * 4);
    }
    const idx: number[] = [];
    for (let j = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("aWay", new THREE.BufferAttribute(way, 4)); g.setAttribute("aSand", new THREE.BufferAttribute(snd, 1));
    g.setIndex(idx); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.terrain);
    m.matrixAutoUpdate = false;
    this.chunks.set(key, m); this.scene.add(m);
  }

  private buildSky(sunDir: THREE.Vector3) {
    const look = this.look, group = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1300, 24, 14), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTop: { value: new THREE.Color(look.skyTop) }, uLow: { value: new THREE.Color(look.skyLow) }, uHaze: { value: new THREE.Color(look.haze) }, uSun: { value: new THREE.Color(look.sun) }, uDir: { value: sunDir } },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `
        precision highp float; uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uHaze; uniform vec3 uSun; uniform vec3 uDir; varying vec3 vP;
        float h(vec2 p){ p = fract(p*vec2(0.1031,0.1030)); p += dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){
          vec3 d = normalize(vP); float y = max(d.y, 0.0);
          vec3 c = mix(uHaze, uLow, smoothstep(0.0, 0.10, y)); c = mix(c, uTop, smoothstep(0.05, 0.62, y));
          // Cirros altos, muy suaves
          vec2 q = d.xz / (y + 0.18) * vec2(1.3, 3.1);
          float cl = n(q) * 0.55 + n(q * 2.7) * 0.3 + n(q * 6.1) * 0.15;
          c = mix(c, vec3(1.0), smoothstep(0.56, 0.86, cl) * 0.42 * smoothstep(0.03, 0.22, y));
          float s = max(dot(d, uDir), 0.0);
          c += uSun * (pow(s, 7.0) * 0.12 + pow(s, 60.0) * 0.25 + smoothstep(0.9996, 0.9999, s) * 1.2);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    }));
    dome.renderOrder = -3;
    group.add(dome);
    // Dos cordilleras al fondo, comidas por la calima
    for (const [k, rad, amp, mix, sd] of [[0, 1150, 78, 0.62, 21], [1, 1020, 46, 0.4, 5]] as const) {
      const seg = 160, pos: number[] = [], col: number[] = [], idx: number[] = [];
      const top = new THREE.Color(look.mountain).lerp(new THREE.Color(look.haze), mix), low = new THREE.Color(look.haze);
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2, u = Math.cos(a) * 4, v = Math.sin(a) * 4;
        const hgt = Math.max(3, (noise2(u + 40, v + 40, sd + (this.course.stage.seed % 97)) * 0.7 + 0.35 + (1 - Math.abs(noise2(u * 3.1 + 9, v * 3.1 + 9, sd))) * 0.45 + noise2(u * 9, v * 9, sd) * 0.09) * amp * look.mountains);
        const x = Math.sin(a) * rad, z = -Math.cos(a) * rad;
        pos.push(x, -60, z, x, hgt, z);
        col.push(low.r, low.g, low.b, top.r, top.g, top.b);
        if (i < seg) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: false }));
      m.renderOrder = -2 + k;
      group.add(m);
    }
    return group;
  }

  private buildSigns() {
    const c = this.course, tex = (w: number, h: number, draw: (x: CanvasRenderingContext2D) => void) => {
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
    };
    const arch = (s: number, color: string, checker: boolean) => {
      const p = c.path, i = Math.round(s / 4), x = p.x[i]!, z = p.z[i]!, h = p.h[i]!;
      const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ color });
      for (const sd of [-1, 1]) { const col = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 5.4, 10), mat); col.position.set(sd * 5.6, 2.3, 0); g.add(col); }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(12.6, 1.5, 1.15), mat); beam.position.y = 5.2; g.add(beam);
      const t = tex(1024, 122, (q) => {
        q.fillStyle = color; q.fillRect(0, 0, 1024, 122);
        q.fillStyle = "#f5f7fa"; q.font = "italic 900 88px 'Arial Narrow', Arial, sans-serif"; q.textAlign = "center"; q.fillText("ACM MOTORSPORT", 512, 92, 640);
        if (checker) for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) { q.fillStyle = (a + b) % 2 ? "#080a0f" : "#f5f7fa"; q.fillRect(a * 30, b * 31, 30, 31); q.fillRect(1024 - (a + 1) * 30, b * 31, 30, 31); }
        else for (const [k, f] of ["#c60b1e", "#ffc400", "#ffc400", "#c60b1e"].entries()) { q.fillStyle = f; q.fillRect(0, k * 31, 130, 31); q.fillRect(894, k * 31, 130, 31); }
      });
      for (const sd of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 1.5), new THREE.MeshLambertMaterial({ map: t })); f.position.set(0, 5.2, sd * 0.585); if (sd < 0) f.rotation.y = Math.PI; g.add(f); }
      g.position.set(x, c.height(x, z), z); g.rotation.y = -h; this.scene.add(g);
    };
    arch(16, "#101e36", false); arch(c.length, "#d91f30", true);
    if (c.zone) for (const [s, on] of [[c.zone.from, true], [c.zone.to, false]] as const) {
      const p = c.path, i = Math.round(s / 4), h = p.h[i]!;
      const t = tex(128, 128, (q) => {
        q.beginPath(); q.arc(64, 64, 62, 0, 7); q.fillStyle = "#f5f7fa"; q.fill(); q.lineWidth = 14; q.strokeStyle = on ? "#d91f30" : "#4a4f58"; q.beginPath(); q.arc(64, 64, 55, 0, 7); q.stroke();
        q.fillStyle = on ? "#080a0f" : "#8a909b"; q.font = "900 64px Arial, sans-serif"; q.textAlign = "center"; q.fillText("50", 64, 87);
        if (!on) { q.lineWidth = 10; q.beginPath(); q.moveTo(28, 100); q.lineTo(100, 28); q.stroke(); }
      });
      for (const sd of [-1, 1]) {
        const x = p.x[i]! + Math.cos(h) * sd * 5.2, z = p.z[i]! + Math.sin(h) * sd * 5.2, y = c.height(x, z);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), new THREE.MeshLambertMaterial({ color: "#8d939c" })); post.position.set(x, y + 1.2, z);
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide })); face.position.set(x + Math.sin(h) * -0.07, y + 2.5, z + Math.cos(h) * 0.07); face.rotation.y = -h;
        this.scene.add(post, face);
      }
    }
  }

  private buildDust() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX_DUST * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aD", new THREE.BufferAttribute(new Float32Array(MAX_DUST * 2), 2).setUsage(THREE.DynamicDrawUsage));
    this.dust = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uC: { value: new THREE.Color(this.look.dust) }, uH: { value: 500 } },
      vertexShader: `attribute vec2 aD; uniform float uH; varying float vA; varying float vS; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = aD.y * smoothstep(0.8, 3.5, -mv.z); vS = position.x + position.z; gl_PointSize = clamp(aD.x * uH / -mv.z, 0.0, 420.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `precision mediump float; uniform vec3 uC; varying float vA; void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p) * 2.0; float a = smoothstep(1.0, 0.1, d); gl_FragColor = vec4(uC * (1.06 - p.y * 0.3), a * a * vA); 
        #include <colorspace_fragment>
      }`,
    }));
    this.dust.frustumCulled = false; this.dust.renderOrder = 5; this.scene.add(this.dust);
  }

  private emit(s: Sim, strength: number) {
    const fx = Math.sin(s.yaw), fz = -Math.cos(s.yaw);
    for (const sd of [-1, 1]) {
      const d = this.dustData[this.dustNext++ % MAX_DUST]!;
      const j = () => (Math.random() - 0.5);
      d.x = s.x - fx * 1.7 - fz * sd * 0.72 + j() * 0.3; d.z = s.z - fz * 1.7 + fx * sd * 0.72 + j() * 0.3; d.y = s.groundY + 0.25;
      d.vx = s.vx * 0.22 + j() * 1.8; d.vz = s.vz * 0.22 + j() * 1.8; d.vy = 0.7 + Math.random() * 1.3 * strength;
      d.age = 0; d.life = 0.9 + Math.random() * 1.1; d.size = 0.7 + strength * 0.9;
    }
  }

  private refreshProps(x: number, z: number) {
    if (Math.hypot(x - this.propAt.x, z - this.propAt.y) < 35) return;
    this.propAt.set(x, z);
    const count: Record<string, number> = {}, M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();
    let sh = 0;
    const sun = this.terrain.uniforms.uSunDir!.value as THREE.Vector3;
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
    const place = (p: Prop, d: number) => {
      const m = this.inst[p.kind];
      if (!m || (p.kind === "bush" && d > 230) || (p.kind === "rock" && d > 330)) return;
      const i = count[p.kind] ?? 0;
      if (i >= m.instanceMatrix.count) return;
      count[p.kind] = i + 1;
      M.compose(P.set(p.x, p.y - (p.kind === "bush" ? 0.05 : 0.15), p.z), q.setFromAxisAngle(up, p.kind === "house" ? -p.rot : p.rot), S.setScalar(p.size));
      m.setMatrixAt(i, M);
      m.setColorAt(i, C.setScalar(0.78 + p.tone * 0.42));
      if (d < 170 && sh < 1200) {
        const r = p.kind === "bush" ? p.size * 0.85 : p.kind === "rock" ? p.size * 1.35 : p.kind === "house" ? p.size * 1.7 : p.size * 2.1;
        const off = p.kind === "palm" ? 5 : p.kind === "tree" ? 2.4 : 0.35;
        const sx = p.x - (sun.x / sun.y) * off * p.size * 0.6, sz = p.z - (sun.z / sun.y) * off * p.size * 0.6;
        this.shadows.setMatrixAt(sh++, M.compose(P.set(sx, this.course.height(sx, sz) + 0.07, sz), q.identity(), S.set(r, 1, r)));
      }
    };
    for (let a = cx - 3; a <= cx + 3; a++) for (let b = cz - 3; b <= cz + 3; b++) for (const p of this.course.props(a, b)) {
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < 420) place(p, d);
    }
    for (const [k, m] of Object.entries(this.inst)) { m.count = count[k] ?? 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    this.shadows.count = sh; this.shadows.instanceMatrix.needsUpdate = true;
    // Terreno: solo lo que está cerca; si alguien se pierde de verdad, se crea sobre la marcha
    for (let a = -VIEW; a <= VIEW; a++) for (let b = -VIEW; b <= VIEW; b++) if (a * a + b * b <= VIEW * VIEW + 1) this.chunk(cx + a, cz + b, Math.max(Math.abs(a), Math.abs(b), 2));
    for (const [k, m] of this.chunks) { const [a, b] = k.split(",").map(Number); m.visible = Math.hypot(a! - cx, b! - cz) <= VIEW + 1; }
  }

  /**
   * Cambiar el tamaño del lienzo borra lo pintado. Si se hace después de pintar (ResizeObserver, o al bajar la resolución
   * en un móvil lento), ese fotograma sale en negro: es el parpadeo que veían en iPhone. Por eso solo se marca aquí y se
   * aplica al principio del siguiente render, justo antes de pintar.
   */
  resize() { this.dirty = true; }

  private applySize() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    this.dirty = false;
    if (w === this.sizeW && h === this.sizeH && this.dpr === this.sizeDpr) return;
    this.sizeW = w; this.sizeH = h; this.sizeDpr = this.dpr;
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    (this.dust.material as THREE.ShaderMaterial).uniforms.uH!.value = h * this.dpr * 0.9;
    this.camera.updateProjectionMatrix();
  }

  bump(force: number) { this.shake = Math.min(1, this.shake + force); }

  /** `orbit`: cámara de presentación, para la salida y la llegada. `shift` descentra el coche (se usa para sacar la portada) y `drop` lo sube en pantalla. */
  render(s: Sim, dt: number, braking: boolean, orbit?: { angle: number; dist: number; height: number; shift?: number; drop?: number }) {
    if (this.dirty) this.applySize();
    const portrait = this.camera.aspect < 1;
    this.refreshProps(s.x, s.z);
    const v = Math.abs(s.speed), car = this.car;

    // Carrocería: balanceo, cabeceo y rebote sobre las ruedas
    car.root.position.set(s.x, s.y, s.z);
    car.root.rotation.set(s.pitch, -s.yaw, -s.roll, "YXZ");
    const acc = clamp((s.vy - this.lastVy) * 0.02, -0.12, 0.12); this.lastVy = s.vy;
    this.bobV += (-this.bob * 170 - this.bobV * 13) * Math.min(dt, 0.03) - acc * 3; this.bob = clamp(this.bob + this.bobV * Math.min(dt, 0.03), -0.13, 0.13);
    const rough = s.air ? 0 : s.surface === "road" ? 0.4 : 1, tick = performance.now() / 1000;
    const jit = rough * Math.min(v / 22, 1) * 0.012;
    car.body.position.y = this.bob + Math.sin(tick * 41) * jit;
    car.body.rotation.set((braking ? -0.025 : 0.01) * Math.min(v / 10, 1) + Math.sin(tick * 33) * jit * 0.7, 0, s.steer * Math.min(v / 20, 1) * 0.055 + Math.sin(tick * 27) * jit);
    this.spin -= (s.speed / 0.39) * dt;
    car.wheels.forEach((w, i) => { if (i < 2) w.rotation.y = -s.steer * 0.5; w.children[0]!.rotation.x = this.spin; });
    car.brakes.emissiveIntensity = braking ? 1.6 : 0.15;
    const u = this.terrain.uniforms;
    (u.uCar!.value as THREE.Vector4).set(s.x, s.z, Math.sin(s.yaw), Math.cos(s.yaw)); u.uCarH!.value = Math.max(0, s.y - s.groundY);

    // Polvo
    if (!s.air && v > 4 && Math.random() < Math.min(1, v / 14 + s.slip * 0.3) * dt * 60) this.emit(s, clamp(v / 24 + s.slip * 0.15, 0.2, 1.4) * (s.surface === "road" ? 0.85 : 1.1));
    const dp = this.dust.geometry.getAttribute("position") as THREE.BufferAttribute, da = this.dust.geometry.getAttribute("aD") as THREE.BufferAttribute;
    this.dustData.forEach((d, i) => {
      d.age += dt; const t = d.age / d.life;
      if (t < 1) { d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const k = Math.exp(-1.6 * dt); d.vx *= k; d.vy *= k; d.vz *= k; }
      dp.setXYZ(i, d.x, d.y, d.z); da.setXY(i, d.size * (0.7 + t * 3.2), t < 1 ? 0.5 * (1 - t) * Math.min(1, t * 9) : 0);
    });
    dp.needsUpdate = da.needsUpdate = true;

    // Cámara
    this.shake *= Math.exp(-5 * dt);
    if (orbit) {
      const a = s.yaw + orbit.angle, x = s.x + Math.sin(a) * orbit.dist, z = s.z - Math.cos(a) * orbit.dist;
      this.camera.position.set(x, Math.max(s.y + orbit.height, this.course.height(x, z) + 0.7), z);
      const k = orbit.shift ?? 0;
      this.camera.lookAt(s.x + Math.cos(a) * k, s.y + 1.05 - (orbit.drop ?? 0), s.z + Math.sin(a) * k);
      this.camera.fov = portrait ? 58 : 42; this.first = true;
    } else {
      const lag = 1 - Math.exp(-(s.air ? 1.5 : 4.2) * dt);
      const dirYaw = v > 3 && s.speed > 0 ? Math.atan2(s.vx, -s.vz) : s.yaw;
      let d = dirYaw * 0.4 + s.yaw * 0.6; if (Math.abs(dirYaw - s.yaw) > 2) d = s.yaw;
      if (this.first) this.camYaw = s.yaw;
      let e = d - this.camYaw; while (e > Math.PI) e -= 6.28318; while (e < -Math.PI) e += 6.28318;
      this.camYaw += e * lag;
      const dist = (portrait ? 8.6 : 7.1) + v * 0.035, fx = Math.sin(this.camYaw), fz = -Math.cos(this.camYaw);
      const x = s.x - fx * dist, z = s.z - fz * dist, y = Math.max(s.y + (portrait ? 3.7 : 2.9), this.course.height(x, z) + 1.5);
      const cy = this.first ? y : lerp(this.camPos.y, y, 1 - Math.exp(-7 * dt));
      this.camPos.set(x, cy, z); this.first = false;
      const sh = this.shake * 0.22;
      this.camera.position.set(x + (Math.random() - 0.5) * sh, cy + (Math.random() - 0.5) * sh, z + (Math.random() - 0.5) * sh);
      this.camera.lookAt(s.x + fx * 7, s.y + (portrait ? 0.4 : 1.35), s.z + fz * 7);
      this.camera.fov = (portrait ? 70 : 56) + v * 0.32;
    }
    this.camera.updateProjectionMatrix();
    this.sky.position.set(this.camera.position.x, this.camera.position.y * 0.85, this.camera.position.z);
    this.renderer.render(this.scene, this.camera);

    // Si el móvil no llega, se baja la resolución en vez de dar tirones
    if (++this.frames > 40 && !orbit) {
      this.slow = dt > 0.027 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
      if (this.slow > 45 && this.dpr > 0.75) { this.dpr = Math.max(0.75, this.dpr * 0.8); this.resize(); this.slow = 0; }
    }
  }

  /** Foto vertical del coche para las historias. */
  photo(s: Sim, w: number, h: number): HTMLCanvasElement {
    const out = document.createElement("canvas"); out.width = w; out.height = h;
    this.renderer.setPixelRatio(1); this.renderer.setSize(w, h, false); this.camera.aspect = w / h;
    this.dirty = false; this.sizeW = 0; // que este render use el tamaño de la foto y el siguiente vuelva al de pantalla
    this.render(s, 0.0001, false, { angle: 0.75, dist: 9.8, height: 1.35, drop: -0.7 });
    out.getContext("2d")!.drawImage(this.canvas, 0, 0);
    this.resize();
    return out;
  }

  dispose() {
    this.car.dispose();
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        for (const m of [o.material].flat() as THREE.Material[]) { (m as THREE.MeshLambertMaterial).map?.dispose(); m.dispose(); }
      }
    });
    this.renderer.dispose();
  }
}
