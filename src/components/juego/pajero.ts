import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/**
 * El Pajero de Andrés en low-poly, a partir de sus fotos: negro mate, batalla larga, defensa y estribos
 * de tubo, barras de techo, antena plana delante, rueda de repuesto y dorsal 205. Sin logos de marcas de coches.
 * El morro mira a −z. El origen está en el suelo, en el centro entre ejes.
 */
export type PajeroModel = { root: THREE.Group; body: THREE.Group; wheels: THREE.Object3D[]; brakes: THREE.MeshLambertMaterial; dispose: () => void };

const WHEEL_R = 0.39, AXLE = 1.35, TRACK = 0.72;

function label(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const FONT = "'Arial Narrow', 'Roboto Condensed', Arial, sans-serif";

export function buildPajero(): PajeroModel {
  const parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const add = (m: THREE.Material, g: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const q = g.index ? g.toNonIndexed() : g;
    q.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    const a = parts.get(m);
    if (a) a.push(q); else parts.set(m, [q]);
  };
  const lam = (color: string, extra: THREE.MeshLambertMaterialParameters = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
  const paint = new THREE.MeshStandardMaterial({ color: "#1b1d21", roughness: 0.62, metalness: 0.15, flatShading: true });
  const trim = lam("#0d0e10"), glass = new THREE.MeshStandardMaterial({ color: "#1d2a35", roughness: 0.16, metalness: 0.7 });
  const steel = new THREE.MeshStandardMaterial({ color: "#c9ced4", roughness: 0.32, metalness: 0.55 });
  const tyre = lam("#17171a", { flatShading: true }), rim = lam("#c3c7cc", { flatShading: true });
  const lamp = lam("#fff6da", { emissive: "#fff0c0", emissiveIntensity: 0.55 }), amber = lam("#f08a1d"), brakes = lam("#a3141c", { emissive: "#ff2020", emissiveIntensity: 0.15 });
  const white = lam("#eef0f2");

  // Perfil lateral: u hacia delante, v hacia arriba.
  const side = (pts: [number, number][], width: number, arches = false) => {
    const s = new THREE.Shape();
    s.moveTo(pts[0]![0], pts[0]![1]);
    for (const p of pts.slice(1)) s.lineTo(p[0], p[1]);
    if (arches) {
      s.lineTo(-AXLE - 0.5, 0.5); s.absarc(-AXLE, 0.46, 0.5, Math.PI, 0, true);
      s.lineTo(AXLE - 0.5, 0.5); s.absarc(AXLE, 0.46, 0.5, Math.PI, 0, true);
    }
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: width - 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 7 });
    g.translate(0, 0, -(width - 0.06) / 2);
    g.rotateY(Math.PI / 2); // u → −z
    g.deleteAttribute("uv");
    return g;
  };
  // Perfil en sentido horario empezando abajo delante
  add(paint, side([[2.12, 0.5], [2.14, 0.98], [2.02, 1.06], [0.98, 1.17], [-2.2, 1.17], [-2.24, 0.52]], 1.62, true));
  add(paint, side([[0.98, 1.15], [0.44, 1.76], [0.3, 1.8], [-2.02, 1.82], [-2.12, 1.76], [-2.22, 1.15]], 1.46));
  add(trim, new THREE.BoxGeometry(1.2, 0.3, 3.9), 0, 0.52, 0);

  for (const z of [-AXLE, AXLE]) add(trim, new THREE.BoxGeometry(1.14, 0.62, 1.06), 0, 0.78, z); // pasos de rueda

  // Cristales
  const quad = (a: number[], b: number[], c: number[], d: number[]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
    g.computeVertexNormals();
    return g;
  };
  const win = (f0: number, f1: number, r1: number, r0: number) => {
    for (const s of [-1, 1]) {
      const lo = 0.742, y0 = 1.23, y1 = 1.68;
      const p = [[s * lo, y0, -f0], [s * lo, y1, -f1], [s * lo, y1, -r1], [s * lo, y0, -r0]];
      const [a, b, c, d] = s > 0 ? p : [p[3]!, p[2]!, p[1]!, p[0]!];
      add(glass, quad(a!, b!, c!, d!));
    }
  };
  win(0.84, 0.44, -0.02, -0.02); win(-0.1, -0.1, -0.9, -0.9); win(-0.98, -0.98, -1.98, -2.05);
  const ws = 0.66;
  add(glass, quad([-ws, 1.23, -0.945], [-ws * 0.97, 1.7, -0.53], [ws * 0.97, 1.7, -0.53], [ws, 1.23, -0.945]));
  add(glass, quad([ws * 0.92, 1.26, 2.235], [ws * 0.9, 1.69, 2.165], [-ws * 0.9, 1.69, 2.165], [-ws * 0.92, 1.26, 2.235]));

  // Frontal: calandra, faros, intermitentes, toma de aire y defensa de tubo
  add(trim, new THREE.BoxGeometry(1.0, 0.26, 0.05), 0, 0.86, -2.16);
  for (let i = 0; i < 3; i++) add(lam("#2b2e33"), new THREE.BoxGeometry(0.94, 0.02, 0.02), 0, 0.79 + i * 0.07, -2.195);
  add(trim, new THREE.BoxGeometry(1.7, 0.2, 0.24), 0, 0.58, -2.22);
  add(trim, new THREE.BoxGeometry(0.4, 0.06, 0.34), 0, 1.16, -1.4);
  const tube = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r = 0.03) => {
    const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), d = b.clone().sub(a);
    const g = new THREE.CylinderGeometry(r, r, d.length(), 7);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
    const m = a.add(b).multiplyScalar(0.5);
    add(steel, g, m.x, m.y, m.z);
  };
  for (const s of [-1, 1]) {
    add(lamp, new THREE.CylinderGeometry(0.115, 0.115, 0.06, 14), s * 0.62, 0.87, -2.18, Math.PI / 2);
    add(amber, new THREE.BoxGeometry(0.1, 0.16, 0.06), s * 0.77, 0.87, -2.13);
    tube(s * 0.36, 0.5, -2.38, s * 0.36, 1.12, -2.34); tube(s * 0.8, 0.62, -2.3, s * 0.8, 0.98, -2.28);
    tube(s * 0.8, 0.98, -2.28, s * 0.36, 1.12, -2.34); tube(s * 0.8, 0.62, -2.3, s * 0.36, 0.68, -2.38);
    tube(s * 0.84, 0.46, -0.8, s * 0.84, 0.46, 0.82, 0.045); tube(s * 0.84, 0.46, -0.8, s * 0.6, 0.5, -0.86); tube(s * 0.84, 0.46, 0.82, s * 0.6, 0.5, 0.88);
    add(brakes, new THREE.BoxGeometry(0.15, 0.3, 0.04), s * 0.72, 0.92, 2.25);
    add(amber, new THREE.BoxGeometry(0.15, 0.08, 0.045), s * 0.72, 1.1, 2.25);
    add(trim, new THREE.BoxGeometry(0.16, 0.2, 0.1), s * 0.93, 1.3, -0.78);
    add(trim, new THREE.BoxGeometry(0.28, 0.34, 0.02), s * TRACK, 0.36, 1.93); // faldillas
    add(trim, new THREE.BoxGeometry(0.05, 0.07, 1.9), s * 0.62, 1.9, 0.7);
  }
  tube(-0.36, 1.12, -2.34, 0.36, 1.12, -2.34); tube(-0.36, 0.8, -2.37, 0.36, 0.8, -2.37);
  add(trim, new THREE.BoxGeometry(1.7, 0.2, 0.2), 0, 0.58, 2.28);
  for (const z of [-0.1, 0.75, 1.55]) add(trim, new THREE.BoxGeometry(1.4, 0.045, 0.07), 0, 1.93, z);
  add(white, new THREE.BoxGeometry(0.52, 0.045, 0.44), 0, 1.86, 0.18); // antena plana, delante del techo solar

  // Ruedas
  const wheelGeo = (group: Map<THREE.Material, THREE.BufferGeometry[]>) => {
    const put = (m: THREE.Material, g: THREE.BufferGeometry) => { const q = g.index ? g.toNonIndexed() : g; const a = group.get(m); if (a) a.push(q); else group.set(m, [q]); };
    put(tyre, new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, 0.25, 18).rotateZ(Math.PI / 2));
    for (let i = 0; i < 18; i++) put(tyre, new THREE.BoxGeometry(0.27, 0.035, 0.05).translate(0, WHEEL_R, 0).rotateX((i / 18) * Math.PI * 2));
    put(rim, new THREE.CylinderGeometry(0.225, 0.225, 0.262, 14).rotateZ(Math.PI / 2));
    put(rim, new THREE.CylinderGeometry(0.07, 0.09, 0.32, 8).rotateZ(Math.PI / 2));
    for (let i = 0; i < 6; i++) put(trim, new THREE.CylinderGeometry(0.034, 0.034, 0.27, 6).rotateZ(Math.PI / 2).translate(0, 0.15, 0).rotateX((i / 6) * Math.PI * 2));
    return group;
  };
  const toMeshes = (map: Map<THREE.Material, THREE.BufferGeometry[]>) => [...map].map(([m, gs]) => {
    for (const g of gs) { g.deleteAttribute("uv"); if (!g.getAttribute("normal")) g.computeVertexNormals(); }
    return new THREE.Mesh(mergeGeometries(gs), m);
  });
  const spare = wheelGeo(new Map());
  for (const [m, gs] of spare) for (const g of gs) add(m, g.rotateY(Math.PI / 2), 0.12, 1.06, 2.4);

  const body = new THREE.Group();
  body.add(...toMeshes(parts));

  // Rótulos propios
  const textures: THREE.Texture[] = [];
  const decal = (t: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry: number, rx = 0) => {
    textures.push(t);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0, "YXZ");
    body.add(m);
  };
  const dorsal = label(256, 200, (c) => {
    c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, 256, 200);
    c.fillStyle = "#d91f30"; c.fillRect(0, 0, 256, 34);
    c.fillStyle = "#fff"; c.font = `700 24px ${FONT}`; c.textAlign = "center"; c.fillText("ACM MOTORSPORT", 128, 26, 236);
    c.fillStyle = "#080a0f"; c.font = `900 150px ${FONT}`; c.fillText("205", 128, 172, 236);
  });
  const stripe = label(512, 64, (c) => {
    c.fillStyle = "#c60b1e"; c.fillRect(0, 0, 512, 16); c.fillRect(0, 48, 512, 16);
    c.fillStyle = "#ffc400"; c.fillRect(0, 16, 512, 32);
  });
  const acm = label(256, 80, (c) => { c.fillStyle = "#f5f7fa"; c.font = `italic 900 84px ${FONT}`; c.textAlign = "center"; c.fillText("ACM", 128, 70, 250); });
  for (const s of [-1, 1]) {
    const ry = (s * Math.PI) / 2;
    decal(dorsal, 0.52, 0.41, s * 0.816, 0.92, 0.36, ry);
    decal(stripe, 2.2, 0.055, s * 0.816, 1.13, -0.1, ry);
    decal(acm, 0.62, 0.2, s * 0.746, 1.44, 1.52, ry);
  }
  decal(dorsal, 0.3, 0.235, -0.42, 1.5, 2.215, 0, -0.16);
  decal(acm, 0.42, 0.13, 0.3, 1.6, 2.205, 0, -0.16);
  decal(label(256, 80, (c) => { c.fillStyle = "#f5f7fa"; c.fillRect(0, 0, 256, 80); c.fillStyle = "#101820"; c.font = `700 62px ${FONT}`; c.textAlign = "center"; c.fillText("ACM 1989", 128, 62, 236); }), 0.4, 0.13, -0.48, 0.78, 2.262, 0);

  const root = new THREE.Group();
  root.add(body);
  const wheels = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => {
    const pivot = new THREE.Group(), spin = new THREE.Group();
    spin.add(...toMeshes(wheelGeo(new Map())));
    pivot.add(spin);
    pivot.position.set(sx! * TRACK, WHEEL_R, sz! * AXLE);
    root.add(pivot);
    return pivot;
  });
  return {
    root, body, wheels, brakes,
    dispose: () => {
      textures.forEach((t) => t.dispose());
      root.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
    },
  };
}
