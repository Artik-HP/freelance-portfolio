// Stage dressing: plinths, stones, droplets, pearls, ingredients, an arch.
// Everything here is generated — there are no model files or photos.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { lathe, mat, shadowed } from "./studio.js";

// ------------------------------------------------------------------ plinths
// Each returns { group, topY, radius }: where the product stands, and how far
// the plinth reaches sideways (the mirror floor fades from that distance).
export function makePlinth(kind, { color = "#d8c3c9", rough = 0.78, radius = 0.95, height = 0.45 } = {}) {
  const group = new THREE.Group();
  const m = () => mat.matte(color, { roughness: rough });
  let topY = height;
  let reach = radius;

  if (kind === "steps") {
    // Two stacked discs: a wide low step and a narrower upper one.
    const h1 = height * 0.5;
    const h2 = height * 0.55;
    group.add(new THREE.Mesh(lathe([[0, 0], [radius, 0], [radius, h1], [0, h1]], [0, 0.025, 0.04, 0]), m()));
    const up = new THREE.Mesh(lathe([[0, 0], [radius * 0.72, 0], [radius * 0.72, h2], [0, h2]], [0, 0.02, 0.04, 0]), m());
    up.position.y = h1;
    group.add(up);
    topY = h1 + h2;
  } else if (kind === "cube") {
    const s = radius * 1.7;
    const box = new THREE.Mesh(new RoundedBoxGeometry(s, height * 1.15, s, 8, 0.045), m());
    box.position.y = (height * 1.15) / 2;
    box.rotation.y = 0.22;
    group.add(box);
    topY = height * 1.15;
    reach = radius * 1.1;
  } else if (kind === "slab") {
    const w = radius * 2.7;
    const d = radius * 1.7;
    const box = new THREE.Mesh(new RoundedBoxGeometry(w, height * 0.7, d, 8, 0.05), m());
    box.position.y = (height * 0.7) / 2;
    group.add(box);
    topY = height * 0.7;
    reach = radius * 1.4;
  } else {
    group.add(new THREE.Mesh(lathe([[0, 0], [radius, 0], [radius, height], [0, height]], [0, 0.03, 0.05, 0]), m()));
  }
  shadowed(group);
  return { group, topY, radius: reach };
}

// A tall arched panel standing behind the plinth: gives the picture depth and
// a "designed" look. Soft because it sits far out of focus.
export function makeArch(color, { width = 2.5, height = 3.4, depth = 0.22, rough = 0.9 } = {}) {
  const r = width / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, 0);
  s.lineTo(-r, height - r);
  s.absarc(0, height - r, r, Math.PI, 0, true);
  s.lineTo(r, 0);
  s.lineTo(-r, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4, curveSegments: 48 });
  const mesh = new THREE.Mesh(geo, mat.matte(color, { roughness: rough }));
  shadowed(mesh, true, true);
  return mesh;
}

// ---------------------------------------------------------------- decoration
// A smooth stone: a sphere pushed around by a few low-frequency waves.
export function pebble(rand, size, color, rough = 0.82) {
  const g = new THREE.SphereGeometry(1, 56, 40);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const a = rand() * 10;
  const b = rand() * 10;
  const c = rand() * 10;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = 1 + 0.1 * Math.sin(v.x * 2.1 + a) * Math.cos(v.y * 1.7 + b) + 0.07 * Math.sin(v.z * 2.9 + c);
    v.multiplyScalar(n);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat.matte(color, { roughness: rough }));
  const sy = size * (0.5 + 0.22 * rand());
  m.scale.set(size, sy, size * (0.74 + 0.3 * rand()));
  m.rotation.y = rand() * Math.PI * 2;
  m.position.y = sy * 0.78;
  shadowed(m);
  return m;
}

// Nacre pearl: a glossy sphere with a thin-film iridescent sheen.
export function pearl(r, color = "#f6e9ee") {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(r, 48, 32),
    new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 1,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [160, 420],
      sheen: 0.5,
      sheenColor: new THREE.Color("#ffffff"),
    }),
  );
  m.position.y = r;
  shadowed(m);
  return m;
}

// A drop of water: a flattened glass sphere.
export function droplet(r) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(r, 36, 24),
    mat.glass("#ffffff", { thickness: r * 1.4, ior: 1.33, attenuationDistance: 8, roughness: 0.0 }),
  );
  m.scale.y = 0.55;
  m.position.y = r * 0.55;
  shadowed(m, false, false);
  return m;
}

// Ring-shaped scatter of drops on the plinth around a product.
export function dropletsOn(rand, count, { y, innerR, outerR, size = [0.014, 0.05] }) {
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const rr = innerR + (outerR - innerR) * Math.sqrt(rand());
    const d = droplet(size[0] + (size[1] - size[0]) * rand() ** 1.6);
    d.position.set(Math.cos(a) * rr, y + d.position.y, Math.sin(a) * rr);
    g.add(d);
  }
  return g;
}

// Citrus slice: a disc with a rind, segments and pulp painted on top.
export function citrusSlice(r = 0.36, { rind = "#e98a1f", pulp = "#f6a93b", pith = "#fde7b8" } = {}) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
  const cx = 256;
  g.fillStyle = rind;
  g.beginPath();
  g.arc(cx, cx, 254, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = pith;
  g.beginPath();
  g.arc(cx, cx, 238, 0, Math.PI * 2);
  g.fill();
  const segs = 9;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2 + 0.06;
    const a1 = ((i + 1) / segs) * Math.PI * 2 - 0.06;
    const grad = g.createRadialGradient(cx, cx, 10, cx, cx, 220);
    grad.addColorStop(0, "#fbd57a");
    grad.addColorStop(1, pulp);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(cx + Math.cos((a0 + a1) / 2) * 14, cx + Math.sin((a0 + a1) / 2) * 14);
    g.arc(cx, cx, 220, a0, a1);
    g.closePath();
    g.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.MeshPhysicalMaterial({ map, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  const side = new THREE.MeshPhysicalMaterial({ color: rind, roughness: 0.55 });
  const slice = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.07, 64, 1), [side, face, face]);
  shadowed(slice);
  return slice;
}

// A roasted bean: an ellipsoid with the characteristic dark crease. The two
// are siblings in a group (a child of the scaled ellipsoid would be scaled too).
export function coffeeBean(rand, s = 0.09) {
  const g = new THREE.Group();
  const bean = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), mat.gloss("#3a2216", { roughness: 0.32, clearcoat: 0.6 }));
  bean.scale.set(s, s * 0.62, s * 1.38);
  const crease = new THREE.Mesh(new THREE.BoxGeometry(s * 0.1, s * 0.1, s * 2.1), new THREE.MeshStandardMaterial({ color: "#150b06", roughness: 0.9 }));
  crease.position.y = s * 0.6;
  g.add(bean, crease);
  g.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI * 2, (rand() - 0.5) * 0.7);
  shadowed(g);
  return g;
}

// A leaf: a plane bent into a pointed blade with a midrib fold and a curl.
function leafGeometry(len, wid, curl = 0.25) {
  const g = new THREE.PlaneGeometry(1, 1, 8, 22);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5; // 0..1 across
    const v = p.getY(i) + 0.5; // 0..1 along
    const half = wid * Math.pow(Math.sin(Math.PI * Math.min(1, v * 0.98 + 0.01)), 0.75) * (1 - 0.25 * v);
    const x = (u - 0.5) * 2 * half;
    const fold = -Math.abs(x) * 0.5;
    const bend = curl * v * v * len;
    p.setXYZ(i, x, v * len, fold + bend);
  }
  g.computeVertexNormals();
  return g;
}

export function leaf(len, wid, color) {
  const m = new THREE.Mesh(
    leafGeometry(len, wid),
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, side: THREE.DoubleSide, sheen: 0.6, sheenColor: new THREE.Color("#d6f0c4") }),
  );
  shadowed(m);
  return m;
}

// A sprig: curved stem with alternating leaves.
export function branch(rand, { length = 1.7, leaves = 9, size = 0.3, color = "#6e8f68", stem = "#7b6a50" } = {}) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.06, length * 0.4, 0.04),
    new THREE.Vector3(0.0, length * 0.75, -0.02),
    new THREE.Vector3(-0.1, length, 0.03),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.013, 8, false), mat.matte(stem)));
  for (let i = 0; i < leaves; i++) {
    const t = 0.18 + (0.8 * i) / leaves;
    const pt = curve.getPoint(t);
    const side = i % 2 ? 1 : -1;
    const s = size * (1 - 0.45 * t) * (0.85 + 0.3 * rand());
    const l = leaf(s * 1.5, s * 0.5, color);
    l.position.copy(pt);
    l.rotation.set(-0.5 + rand() * 0.3, side * (0.4 + rand() * 0.5), side * (0.9 + rand() * 0.4), "ZXY");
    g.add(l);
  }
  const tip = leaf(size * 0.9, size * 0.3, color);
  tip.position.copy(curve.getPoint(1));
  tip.rotation.set(-0.15, 0, 0.1);
  g.add(tip);
  return g;
}

export function lavender(rand, { height = 1.5, color = "#9a7ad1", stem = "#7d8a5b" } = {}) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.05, height * 0.5, 0),
    new THREE.Vector3(-0.02, height, 0.03),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.011, 6, false), mat.matte(stem)));
  const blossom = mat.matte(color, { roughness: 0.6, sheen: 0.5, sheenColor: new THREE.Color("#e7d9ff") });
  for (let i = 0; i < 24; i++) {
    const t = 0.62 + 0.38 * (i / 24);
    const pt = curve.getPoint(t);
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), blossom);
    const k = 0.034 * (1 - 0.45 * (i / 24));
    m.scale.set(k, k * 1.7, k);
    m.position.set(pt.x + (rand() - 0.5) * 0.045, pt.y, pt.z + (rand() - 0.5) * 0.045);
    m.rotation.z = (rand() - 0.5) * 0.7;
    g.add(m);
  }
  shadowed(g);
  return g;
}

// Satin ribbon wrapped round a box, with a two-loop bow on top.
export function ribbonWrap(w, h, d, color = "#f1c9d6") {
  const g = new THREE.Group();
  const satin = new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, sheen: 1, sheenRoughness: 0.35, sheenColor: new THREE.Color("#ffffff"), clearcoat: 0.4 });
  const band = new THREE.Mesh(new RoundedBoxGeometry(0.07, h + 0.01, d + 0.012, 3, 0.005), satin);
  g.add(band);
  const loop = (sign) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.026, 14, 40), satin);
    t.scale.set(1, 1.5, 0.45);
    t.position.set(sign * 0.15, h / 2 + 0.05, 0);
    t.rotation.set(Math.PI / 2 - 0.35, 0, sign * 0.5);
    g.add(t);
  };
  loop(1);
  loop(-1);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 18), satin);
  knot.scale.set(1, 0.8, 0.9);
  knot.position.set(0, h / 2 + 0.045, 0);
  g.add(knot);
  shadowed(g);
  return g;
}
