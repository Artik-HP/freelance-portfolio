// Packaging builders. Every builder takes a spec and returns
//   { group, height, radius }
// with the object standing on y = 0, centred on the Y axis and its label
// facing +z (towards the camera).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { lathe, curve, roundPoly, mat, labelMesh, patchLiquid, shadowed } from "./studio.js";

const V2 = (x, y) => new THREE.Vector2(x, y);
// Lathe with the seam at the back so it never shows in front.
const turn = (pts, segments = 128) => new THREE.LatheGeometry(pts, segments, Math.PI, Math.PI * 2);

const METALS = {
  gold: "#dcb571",
  rosegold: "#e6a891",
  silver: "#d9dce2",
  champagne: "#e8d6ad",
  copper: "#c98a61",
  bronze: "#b88a55",
};

// "gold" → metal; "#112233" → coloured gloss; "black" / "white" → gloss.
export function capMaterial(c = "gold") {
  if (METALS[c]) return mat.metal(METALS[c], { roughness: 0.22 });
  if (c === "black") return mat.gloss("#19181d");
  if (c === "white") return mat.gloss("#f5f1ee");
  return mat.gloss(c);
}

export function bodyMaterial(color, finish = "satin", extra = {}) {
  switch (finish) {
    case "gloss":
      return mat.gloss(color, extra);
    case "matte":
      return mat.matte(color, { roughness: 0.58, ...extra });
    case "glass":
      return mat.glass(color, extra);
    case "frosted":
      return mat.frosted(color, extra);
    default:
      return mat.plastic(color, { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, ...extra });
  }
}

// Liquid that reads as translucent and lit from behind (see patchLiquid).
export function liquidMaterial(color, o = {}) {
  return patchLiquid(mat.liquid(color, o));
}

function mesh(geo, material, { cast = true, y = 0, x = 0, z = 0 } = {}) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  if (!cast) m.userData.noCast = true;
  return m;
}

// ------------------------------------------------------------------- labels
// Standard Lumora label: brand, product name, type line, volume.
function drawLabel(label = {}, ink = "#fff8f2", accent) {
  return (ctx, w, h) => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const cx = w / 2;
    const sans = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
    const serif = 'Georgia, "Times New Roman", serif';
    ctx.fillStyle = accent ?? ink;
    ctx.font = `600 ${h * 0.115}px ${sans}`;
    ctx.letterSpacing = `${h * 0.05}px`;
    ctx.fillText("LUMORA", cx + h * 0.025, h * 0.15);
    ctx.letterSpacing = "0px";

    const name = label.name ?? "";
    let fs = h * 0.34;
    ctx.font = `italic 500 ${fs}px ${serif}`;
    while (ctx.measureText(name).width > w * 0.7 && fs > h * 0.1) {
      fs -= h * 0.01;
      ctx.font = `italic 500 ${fs}px ${serif}`;
    }
    ctx.fillStyle = ink;
    ctx.fillText(name, cx, h * 0.5);

    ctx.fillStyle = accent ?? ink;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(cx - w * 0.12, h * 0.69, w * 0.24, Math.max(2, h * 0.008));
    ctx.globalAlpha = 1;

    // Small lines shrink (and tighten) until they fit the printed area: a
    // long type line such as «Сыворотка с витамином C» must never be cut.
    const fitLine = (text, weight, start, spacing, y, alpha = 1) => {
      let size = start;
      const setFont = () => {
        ctx.font = `${weight} ${size}px ${sans}`;
        ctx.letterSpacing = `${size * spacing}px`;
      };
      setFont();
      while (ctx.measureText(text).width > w * 0.8 && size > h * 0.035) {
        size -= h * 0.004;
        setFont();
      }
      ctx.globalAlpha = alpha;
      ctx.fillText(text, cx, y);
      ctx.globalAlpha = 1;
    };
    ctx.fillStyle = ink;
    fitLine((label.type ?? "").toUpperCase(), 600, h * 0.078, 0.18, h * 0.81);
    fitLine((label.volume ?? "").toUpperCase(), 500, h * 0.07, 0.12, h * 0.93, 0.85);
    ctx.letterSpacing = "0px";
  };
}

function wrapLabel(spec, { R, y, height, arc = 2.2, px = 2048 }) {
  return labelMesh({ radius: R, height, arc, y, px, draw: drawLabel(spec.label, spec.ink, spec.accent) });
}

// A flat label on a box face.
function flatLabel(spec, { w, h, z, y = 0, x = 0, px = 1024 }) {
  const c = document.createElement("canvas");
  c.width = px;
  c.height = Math.round((px * h) / w);
  drawLabel(spec.label, spec.ink, spec.accent)(c.getContext("2d"), c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5, depthWrite: false }),
  );
  m.position.set(x, y, z);
  return m;
}

// ----------------------------------------------------------------- builders
function jar(s) {
  const R = s.R ?? 0.62;
  const H = s.H ?? 0.58;
  const LH = s.lidH ?? 0.2;
  const g = new THREE.Group();
  g.add(
    mesh(lathe([[0, 0], [R, 0], [R, H], [0, H]], [0, 0.09, 0.035, 0], { segments: 128 }), bodyMaterial(s.body, s.finish)),
    mesh(lathe([[0, H + 0.01], [R * 0.985, H + 0.01], [R * 0.985, H + LH], [0, H + LH]], [0, 0.012, 0.055, 0]), capMaterial(s.cap)),
    wrapLabel(s, { R, y: H * 0.5, height: H * 0.62, arc: 2.3 }),
  );
  return { group: g, height: H + LH, radius: R };
}

function tube(s) {
  const R = s.R ?? 0.3;
  const BH = s.H ?? 1.2;
  const capR = R * 0.9;
  const capH = 0.28;
  const g = new THREE.Group();
  g.add(
    mesh(lathe([[0, 0], [capR, 0], [capR, capH], [0, capH]], [0, 0.03, 0.03, 0]), capMaterial(s.cap)),
  );
  // body: shoulder from the cap, then straight; the top is pressed flat.
  const pts = [V2(capR * 0.98, capH - 0.01), ...curve([[capR, capH], [R * 0.98, capH + 0.06], [R, capH + 0.16]], 8).slice(1)];
  for (let i = 1; i <= 40; i++) pts.push(V2(R, capH + 0.16 + ((BH - 0.16) * i) / 40));
  pts.push(V2(R * 0.5, capH + BH + 0.002), V2(0, capH + BH + 0.002));
  const bg = turn(pts);
  const p = bg.attributes.position;
  const top = capH + BH;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) - (top - 0.34)) / 0.34;
    if (t > 0) p.setZ(i, p.getZ(i) * (1 - 0.88 * Math.min(1, t) ** 1.6));
  }
  bg.computeVertexNormals();
  g.add(mesh(bg, bodyMaterial(s.body, s.finish)));
  // crimped seal: thin ribbed strip across the flattened end
  const seal = mesh(new RoundedBoxGeometry(R * 2.02, 0.07, 0.035, 2, 0.012), bodyMaterial(s.body, s.finish), { y: top - 0.015 });
  g.add(seal);
  g.add(wrapLabel(s, { R: R * 0.995, y: capH + BH * 0.5, height: BH * 0.52, arc: 2.2 }));
  return { group: g, height: capH + BH, radius: R };
}

// Cylindrical bottle: rounded shoulder, neck, and a cap of several kinds.
function bottle(s) {
  const R = s.R ?? 0.4;
  const H = s.H ?? 1.05;
  const nr = s.neckR ?? R * 0.4;
  const y1 = H * 0.76;
  const g = new THREE.Group();
  const body = [
    ...roundPoly([[0, 0], [R, 0], [R, y1]], [0, 0.07, 0], 8),
    ...curve([[R, y1], [R * 0.99, y1 + 0.05], [R * 0.82, y1 + 0.12], [nr * 1.5, y1 + 0.18], [nr, y1 + 0.22]], 22).slice(1),
    V2(nr, H),
    V2(0, H),
  ];
  const glass = s.finish === "glass" || s.finish === "frosted";
  const bodyMesh = mesh(turn(body), bodyMaterial(s.body, s.finish), { cast: !glass });
  g.add(bodyMesh);
  if (glass && s.liquid) {
    g.add(
      mesh(
        turn([...roundPoly([[0, 0.05], [R - 0.06, 0.05], [R - 0.06, y1 * 0.9]], [0, 0.05, 0], 6), V2(R * 0.72, y1 * 0.97), V2(0, y1 * 0.97)]),
        liquidMaterial(s.liquid),
      ),
    );
  }
  let top = H;
  const cap = s.capKind ?? "disc";
  if (cap === "disc") {
    g.add(mesh(lathe([[0, H - 0.01], [R * 0.5, H - 0.01], [R * 0.5, H + 0.13], [0, H + 0.13]], [0, 0.006, 0.035, 0]), capMaterial(s.cap)));
    top = H + 0.13;
  } else if (cap === "flip") {
    const cr = R * 0.58;
    g.add(
      mesh(
        lathe([[0, H - 0.01], [cr, H - 0.01], [cr, H + 0.17], [cr * 0.8, H + 0.23], [0, H + 0.23]], [0, 0.01, 0.01, 0.07, 0]),
        capMaterial(s.cap),
      ),
    );
    top = H + 0.23;
  } else if (cap === "pump") {
    const collar = mesh(lathe([[0, H - 0.01], [nr * 1.5, H - 0.01], [nr * 1.5, H + 0.12], [0, H + 0.12]], [0, 0.01, 0.02, 0]), capMaterial(s.cap));
    const stem = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 20), capMaterial(s.cap), { y: H + 0.19 });
    const head = mesh(lathe([[0, 0], [0.105, 0], [0.105, 0.1], [0.08, 0.13], [0, 0.13]], [0, 0.015, 0.02, 0.02, 0]), capMaterial(s.cap), { y: H + 0.24 });
    const nozzle = mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.26, 20), capMaterial(s.cap), { x: 0.19, y: H + 0.31 });
    nozzle.rotation.z = Math.PI / 2 + 0.06;
    g.add(collar, stem, head, nozzle);
    top = H + 0.38;
  } else if (cap === "spray") {
    const collar = mesh(lathe([[0, H - 0.01], [nr * 1.55, H - 0.01], [nr * 1.55, H + 0.1], [0, H + 0.1]], [0, 0.01, 0.02, 0]), capMaterial(s.cap));
    const head = mesh(
      lathe([[0, 0], [nr * 1.35, 0], [nr * 1.35, 0.18], [nr * 1.15, 0.26], [0, 0.26]], [0, 0.015, 0.02, 0.07, 0]),
      capMaterial(s.cap),
      { y: H + 0.1 },
    );
    const nozzle = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 16), mat.matte("#222", { roughness: 0.6 }), { x: nr * 1.3, y: H + 0.27 });
    nozzle.rotation.z = Math.PI / 2;
    g.add(collar, head, nozzle);
    top = H + 0.36;
  } else if (cap === "screw") {
    const cr = R * 0.62;
    g.add(mesh(lathe([[0, H - 0.01], [cr, H - 0.01], [cr, H + 0.26], [0, H + 0.26]], [0, 0.01, 0.03, 0]), capMaterial(s.cap)));
    top = H + 0.26;
  }
  g.add(wrapLabel(s, { R: R * 0.998, y: y1 * 0.5 + 0.03, height: y1 * 0.7, arc: 2.2 }));
  return { group: g, height: top, radius: R };
}

// Serum dropper: tinted glass bottle, metal collar, rubber bulb.
function dropper(s) {
  const R = s.R ?? 0.38;
  const H = s.H ?? 0.9;
  const nr = 0.15;
  const g = new THREE.Group();
  const y1 = H * 0.7;
  const body = [
    ...roundPoly([[0, 0], [R, 0], [R, y1]], [0, 0.08, 0], 8),
    ...curve([[R, y1], [R * 0.97, y1 + 0.07], [R * 0.7, y1 + 0.15], [nr * 1.4, y1 + 0.2], [nr, y1 + 0.24]], 20).slice(1),
    V2(nr, H),
    V2(0, H),
  ];
  g.add(mesh(turn(body), bodyMaterial(s.body, "glass", { thickness: 0.55, attenuationDistance: 0.55 }), { cast: false }));
  g.add(
    mesh(
      turn([...roundPoly([[0, 0.05], [R - 0.05, 0.05], [R - 0.05, y1 * 0.82]], [0, 0.05, 0], 6), V2(R * 0.6, y1 * 0.9), V2(0, y1 * 0.9)]),
      liquidMaterial(s.liquid ?? s.body),
      { cast: false },
    ),
  );
  g.add(mesh(lathe([[0, H - 0.03], [nr * 1.5, H - 0.03], [nr * 1.5, H + 0.13], [0, H + 0.13]], [0, 0.012, 0.02, 0]), capMaterial(s.cap)));
  // Rubber bulb: a short collar, a round belly, a soft dome.
  // Taller than wide (like a real pipette bulb), not a ball.
  const b0 = H + 0.11;
  const bulb = curve(
    [
      [0.001, b0],
      [nr * 1.06, b0],
      [nr * 1.06, b0 + 0.06],
      [nr * 1.22, b0 + 0.16],
      [nr * 1.28, b0 + 0.3],
      [nr * 1.2, b0 + 0.46],
      [nr * 0.88, b0 + 0.58],
      [nr * 0.4, b0 + 0.64],
      [0.001, b0 + 0.655],
    ],
    44,
  );
  g.add(mesh(turn(bulb), mat.plastic(s.bulb ?? "#1d1b22", { roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 })));
  g.add(wrapLabel(s, { R: R * 0.999, y: y1 * 0.46, height: y1 * 0.66, arc: 2.1 }));
  return { group: g, height: b0 + 0.655, radius: R };
}

// Rectangular perfume flacon: thick glass, liquid, heavy cap.
function flacon(s) {
  const W = s.W ?? 0.95;
  const H = s.H ?? 1.2;
  const D = s.D ?? 0.5;
  const g = new THREE.Group();
  g.add(mesh(new RoundedBoxGeometry(W, H, D, 12, 0.09), bodyMaterial(s.body, "glass", { thickness: 0.9, ior: 1.52, attenuationDistance: 1.4 }), { y: H / 2, cast: false }));
  const lh = H - 0.42;
  g.add(mesh(new RoundedBoxGeometry(W - 0.26, lh, D - 0.24, 8, 0.05), liquidMaterial(s.liquid ?? s.body), { y: 0.2 + lh / 2 }));
  g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 28), capMaterial(s.cap), { y: H + 0.02 }));
  g.add(mesh(new RoundedBoxGeometry(W * 0.5, 0.3, D * 0.9, 8, 0.045), capMaterial(s.cap), { y: H + 0.17 }));
  g.add(flatLabel(s, { w: W * 0.6, h: 0.42, z: D / 2 + 0.003, y: H * 0.5 }));
  return { group: g, height: H + 0.32, radius: Math.max(W, D) / 2 };
}

// Round perfume bottle: thick glass, faceted-looking shoulders, ball cap.
function roundPerfume(s) {
  const R = s.R ?? 0.52;
  const H = s.H ?? 1.0;
  const g = new THREE.Group();
  const outline = [
    ...roundPoly([[0, 0], [R * 0.95, 0], [R, 0.16]], [0, 0.07, 0], 8),
    ...curve([[R, 0.16], [R * 1.02, H * 0.45], [R * 0.9, H * 0.78], [R * 0.4, H * 0.93], [R * 0.22, H]], 30).slice(1),
    V2(0, H),
  ];
  g.add(mesh(turn(outline, 160), bodyMaterial(s.body, "glass", { thickness: 1.0, ior: 1.52, attenuationDistance: 1.3 }), { cast: false }));
  const inner = [
    ...roundPoly([[0, 0.16], [R * 0.82, 0.16], [R * 0.88, 0.3]], [0, 0.05, 0], 6),
    ...curve([[R * 0.88, 0.3], [R * 0.9, H * 0.45], [R * 0.78, H * 0.7], [R * 0.3, H * 0.84]], 22).slice(1),
    V2(0, H * 0.84),
  ];
  g.add(mesh(turn(inner, 128), liquidMaterial(s.liquid ?? s.body)));
  g.add(mesh(lathe([[0, 0], [R * 0.3, 0], [R * 0.3, 0.14], [0, 0.14]], [0, 0.01, 0.03, 0]), capMaterial(s.cap), { y: H - 0.01 }));
  const ball = mesh(new THREE.SphereGeometry(R * 0.34, 48, 32), capMaterial(s.cap), { y: H + 0.27 });
  g.add(ball);
  g.add(wrapLabel(s, { R: R * 1.006, y: H * 0.4, height: H * 0.34, arc: 1.7 }));
  return { group: g, height: H + 0.27 + R * 0.34, radius: R };
}

function lipstick(s) {
  const g = new THREE.Group();
  const R = 0.19;
  const sleeveH = 0.62;
  // case: base + sleeve
  g.add(mesh(lathe([[0, 0], [R, 0], [R, 0.5], [0, 0.5]], [0, 0.02, 0.01, 0]), capMaterial(s.cap)));
  g.add(mesh(lathe([[0, 0.5], [R * 0.97, 0.5], [R * 0.97, 0.5 + sleeveH * 0.24], [0, 0.5 + sleeveH * 0.24]], [0, 0.008, 0.012, 0]), capMaterial(s.cap)));
  // bullet, slanted
  const bh = 0.62;
  const bg = turn([...roundPoly([[0, 0.5], [R * 0.82, 0.5], [R * 0.82, 0.5 + bh]], [0, 0, 0], 4), V2(0, 0.5 + bh)], 96);
  const p = bg.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0.5 + bh - 0.001) p.setY(i, p.getY(i) + p.getX(i) * -0.55 + R * 0.4);
  }
  bg.computeVertexNormals();
  g.add(mesh(bg, mat.gloss(s.body, { roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.12 })));
  // cap, standing beside it
  const cap = new THREE.Group();
  cap.add(mesh(lathe([[0, 0], [R * 1.04, 0], [R * 1.04, 0.95], [0, 0.95]], [0, 0.02, 0.07, 0]), capMaterial(s.cap2 ?? s.cap)));
  cap.add(mesh(lathe([[0, 0.78], [R * 1.055, 0.78], [R * 1.055, 0.82], [0, 0.82]], [0, 0.006, 0.006, 0]), mat.metal(METALS.gold)));
  cap.position.set(0.52, 0, 0.1);
  g.add(cap);
  return { group: g, height: 1.4, radius: 0.72 };
}

function mascara(s) {
  const R = 0.15;
  const H = s.H ?? 1.55;
  const g = new THREE.Group();
  const profile = [
    ...roundPoly([[0, 0], [R, 0], [R, H * 0.52], [R * 0.86, H * 0.56], [R * 0.86, H * 0.97]], [0, 0.04, 0, 0.03, 0.01], 6),
    V2(R * 0.5, H),
    V2(0, H),
  ];
  g.add(mesh(turn(profile, 96), mat.gloss(s.body)));
  g.add(mesh(lathe([[0, 0], [R * 1.05, 0], [R * 1.05, 0.1], [0, 0.1]], [0, 0.012, 0.012, 0]), capMaterial(s.cap), { y: H * 0.5 }));
  g.add(mesh(lathe([[0, 0], [R * 0.9, 0], [R * 0.9, 0.05], [0, 0.05]], [0, 0.01, 0.01, 0]), capMaterial(s.cap), { y: H * 0.86 }));
  g.add(wrapLabel({ ...s, label: { ...s.label, volume: "" } }, { R: R * 1.002, y: H * 0.27, height: H * 0.34, arc: 2.6, px: 1600 }));
  return { group: g, height: H, radius: 0.5 };
}

// A polished mirror: a bright-to-grey gradient with two soft sheen streaks.
// (A real mirror reflects the room; ours would just show the dim studio and
// read as a flat grey slab.)
function mirrorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 512, 384);
  g.addColorStop(0, "#fdfdff");
  g.addColorStop(0.5, "#c8cdd9");
  g.addColorStop(1, "#8d96aa");
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 384);
  x.fillStyle = "#ffffff";
  x.globalAlpha = 0.38;
  x.beginPath();
  x.moveTo(70, 384);
  x.lineTo(200, 0);
  x.lineTo(270, 0);
  x.lineTo(140, 384);
  x.fill();
  x.globalAlpha = 0.2;
  x.beginPath();
  x.moveTo(320, 384);
  x.lineTo(420, 0);
  x.lineTo(450, 0);
  x.lineTo(350, 384);
  x.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Eyeshadow palette: open compact with nine pans and a mirror in the lid.
function palette(s) {
  const W = 1.6;
  const D = 1.15;
  const T = 0.15;
  const g = new THREE.Group();
  g.add(mesh(new RoundedBoxGeometry(W, T, D, 8, 0.05), bodyMaterial(s.body, s.finish ?? "matte"), { y: T / 2 }));
  const colors = s.pans ?? ["#e9c9a6", "#d9a67a", "#c47f5a", "#a85a45", "#7d3a38", "#4d2430", "#f3dcc4", "#cf8f6d", "#8f4a40"];
  for (let i = 0; i < 9; i++) {
    const cx = ((i % 3) - 1) * 0.5;
    const cz = (Math.floor(i / 3) - 1) * 0.345 + 0.01;
    const shimmer = i % 3 === 1 || i === 6;
    g.add(
      mesh(
        new THREE.CylinderGeometry(0.19, 0.19, 0.03, 48),
        new THREE.MeshPhysicalMaterial({
          color: colors[i % colors.length],
          roughness: shimmer ? 0.34 : 0.85,
          metalness: shimmer ? 0.4 : 0,
          sheen: 0.4,
          sheenColor: new THREE.Color("#fff"),
        }),
        { x: cx, y: T + 0.003, z: cz },
      ),
    );
    const ring = mesh(new THREE.TorusGeometry(0.193, 0.009, 8, 48), capMaterial(s.cap ?? "gold"), { x: cx, y: T + 0.018, z: cz });
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
  }
  // Lid: hinged along the back edge, opened ~106°. Its local origin is the
  // hinge, so the lid body is offset forward by D/2 and the whole group is
  // rotated about X. The mirror sits on the lid's underside, which — once
  // opened — is the side facing the camera.
  const hinge = new THREE.Group();
  hinge.position.set(0, T, -D / 2);
  hinge.rotation.x = -(Math.PI / 2 + 0.28);
  hinge.add(mesh(new RoundedBoxGeometry(W, 0.1, D, 8, 0.045), bodyMaterial(s.body, s.finish ?? "matte"), { y: 0.05, z: D / 2 }));
  const mirror = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.22, D - 0.24),
    new THREE.MeshPhysicalMaterial({ map: mirrorTexture(), roughness: 0.04, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.02 }),
  );
  mirror.rotation.x = Math.PI / 2;
  mirror.position.set(0, -0.002, D / 2);
  hinge.add(mirror);
  g.add(hinge);
  return { group: g, height: D * 0.98, radius: W * 0.5, flat: true };
}

function tin(s) {
  const R = s.R ?? 0.55;
  const H = s.H ?? 0.2;
  const g = new THREE.Group();
  g.add(mesh(lathe([[0, 0], [R, 0], [R, H], [0, H]], [0, 0.03, 0.02, 0]), capMaterial(s.body)));
  g.add(mesh(lathe([[0, H + 0.008], [R * 1.012, H + 0.008], [R * 1.012, H + 0.11], [0, H + 0.11]], [0, 0.01, 0.045, 0]), capMaterial(s.cap ?? s.body)));
  // printed lid
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d");
  x.translate(512, 512);
  x.fillStyle = s.ink ?? "#fff";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.font = '600 70px "Segoe UI", Arial, sans-serif';
  x.letterSpacing = "20px";
  x.fillText("LUMORA", 10, -120);
  x.letterSpacing = "0px";
  // Shrink the type until the name fits the lid — never cut the word.
  const name = s.label?.name ?? "";
  let fs = 150;
  x.font = `italic 500 ${fs}px Georgia, serif`;
  while (x.measureText(name).width > 760 && fs > 40) {
    fs -= 4;
    x.font = `italic 500 ${fs}px Georgia, serif`;
  }
  x.fillText(name, 0, 20);
  x.font = '600 50px "Segoe UI", Arial, sans-serif';
  x.letterSpacing = "10px";
  x.fillText((s.label?.type ?? "").toUpperCase(), 0, 150);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(R * 0.93, 64), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.4, metalness: 0.2, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = H + 0.1128;
  g.add(disc);
  return { group: g, height: H + 0.11, radius: R, flat: true };
}

// Reed diffuser: glass jar, liquid, bundle of rattan sticks.
function diffuser(s, rand) {
  const R = s.R ?? 0.5;
  const H = s.H ?? 0.78;
  const nr = 0.14;
  const g = new THREE.Group();
  const y1 = H * 0.8;
  const body = [
    ...roundPoly([[0, 0], [R, 0], [R, y1]], [0, 0.1, 0], 8),
    ...curve([[R, y1], [R * 0.97, y1 + 0.06], [R * 0.6, y1 + 0.12], [nr * 1.4, y1 + 0.16], [nr, y1 + 0.2]], 18).slice(1),
    V2(nr, H + 0.1),
    V2(0, H + 0.1),
  ];
  g.add(mesh(turn(body), bodyMaterial(s.body, s.finish ?? "frosted", { thickness: 0.8 }), { cast: false }));
  g.add(mesh(turn([...roundPoly([[0, 0.07], [R - 0.07, 0.07], [R - 0.07, y1 * 0.8]], [0, 0.06, 0], 6), V2(R * 0.62, y1 * 0.88), V2(0, y1 * 0.88)]), liquidMaterial(s.liquid ?? s.body)));
  const stick = mat.matte(s.stick ?? "#c8a272", { roughness: 0.7 });
  for (let i = 0; i < 9; i++) {
    const L = 1.5 + rand() * 0.18;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, L, 8), stick);
    const az = (i / 9) * Math.PI * 2 + rand() * 0.5;
    const tilt = 0.05 + rand() * 0.14;
    m.position.set(Math.sin(az) * 0.02, H + 0.1 + L / 2 - 0.35, Math.cos(az) * 0.02);
    m.rotation.set(Math.cos(az) * tilt, 0, -Math.sin(az) * tilt);
    m.position.x += Math.sin(az) * tilt * L * 0.5;
    m.position.z += Math.cos(az) * tilt * L * 0.5;
    m.userData.noCast = false;
    g.add(m);
  }
  g.add(wrapLabel(s, { R: R * 0.999, y: y1 * 0.45, height: y1 * 0.5, arc: 2.1 }));
  return { group: g, height: H + 1.3, radius: R };
}

function candle(s) {
  const R = s.R ?? 0.42;
  const H = s.H ?? 0.5;
  const g = new THREE.Group();
  g.add(mesh(lathe([[0, 0], [R, 0], [R, H], [R * 0.93, H + 0.01], [0, H + 0.01]], [0, 0.07, 0.02, 0.01, 0]), bodyMaterial(s.body, s.finish ?? "satin")));
  g.add(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.02, 48), mat.matte("#f6efe2", { roughness: 0.55 }), { y: H - 0.06 }));
  g.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 8), mat.matte("#2a2320"), { y: H - 0.02 }));
  g.add(wrapLabel(s, { R: R * 0.999, y: H * 0.5, height: H * 0.62, arc: 2.0 }));
  return { group: g, height: H + 0.08, radius: R };
}

// Cardboard carton with a printed front.
function carton(s) {
  const W = s.W ?? 1.1;
  const H = s.H ?? 1.5;
  const D = s.D ?? 0.55;
  const g = new THREE.Group();
  g.add(mesh(new RoundedBoxGeometry(W, H, D, 6, 0.022), bodyMaterial(s.body, s.finish ?? "matte", { roughness: 0.62 }), { y: H / 2 }));
  g.add(flatLabel(s, { w: W * (s.labelW ?? 0.72), h: H * (s.labelH ?? 0.5), z: D / 2 + 0.003, y: H * (s.labelY ?? 0.52) }));
  return { group: g, height: H, radius: Math.max(W, D) / 2 };
}

// Lip pencil: slim barrel, metal ferrule, sharpened tip.
function pencil(s) {
  const R = 0.075;
  const H = s.H ?? 1.1;
  const g = new THREE.Group();
  g.add(mesh(lathe([[0, 0], [R, 0], [R, H * 0.8], [0, H * 0.8]], [0, 0.01, 0, 0]), mat.gloss(s.body)));
  g.add(mesh(lathe([[0, 0], [R * 1.04, 0], [R * 1.04, 0.07], [0, 0.07]], [0, 0.005, 0.005, 0]), capMaterial(s.cap ?? "gold"), { y: H * 0.78 }));
  g.add(mesh(turn([V2(R * 0.9, H * 0.85), V2(R * 0.86, H * 0.9), V2(R * 0.15, H), V2(0, H)]), mat.matte(s.tip ?? s.body, { roughness: 0.7 })));
  return { group: g, height: H, radius: R * 2 };
}

export const BUILDERS = { jar, tube, bottle, dropper, flacon, roundPerfume, lipstick, mascara, palette, tin, diffuser, candle, carton, pencil };

export function buildProduct(spec, rand) {
  const b = BUILDERS[spec.kind];
  if (!b) throw new Error(`Unknown container kind: ${spec.kind}`);
  const out = b(spec, rand);
  shadowed(out.group);
  return out;
}
