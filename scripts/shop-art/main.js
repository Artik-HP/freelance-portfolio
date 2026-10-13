// Entry point of the studio page. generate.mjs calls window.shopArt.render(job).
//
// A job describes ONE picture:
//   { id, kind: "product" | "category" | "hero", view: 1 | 2 | 3, spec, samples? }
// and this file turns it into a lit, framed, rendered image.
import * as THREE from "three";
import { createEngine, finish, hashString, mulberry32, diskSample } from "./engine.js";
import { makeEnvironment, makeBackdrop, makeFloor, makeMirrorFloor, liquidUniforms, shadowed } from "./studio.js";
import { makePlinth, makeArch } from "./props.js";
import { buildProduct } from "./products.js";
import { makeLook } from "./looks.js";
import { dress } from "./dress.js";

const SIZES = { product: [1000, 1250], category: [1200, 900], hero: [1250, 1000] };

// The three shots every product gets.
//   1  hero: label to camera, slightly from above, the plinth under it
//   2  detail: closer, from the other side, shallow depth of field
//   3  pack: the product next to its carton
// fitW / fitH: the share of the picture's width / height the subject fills.
const VIEWS = {
  1: { elev: 8, yaw: 0, fitW: 0.6, fitH: 0.64, turn: 0.22, aperture: 0.1, key: [-6.5, 5.6, 2.4], rim: [6, 3.4, -4], plinth: true, glowX: 0.5 },
  2: { elev: 3, yaw: -14, fitW: 0.82, fitH: 0.82, turn: -0.55, aperture: 0.17, key: [6.2, 5.0, 2.6], rim: [-6, 3.2, -4], plinth: false, glowX: 0.4 },
  3: { elev: 12, yaw: 12, fitW: 0.74, fitH: 0.64, turn: 0.12, aperture: 0.1, key: [-5.4, 7.0, 4.2], rim: [6, 3.4, -4], plinth: true, glowX: 0.55, carton: true },
};

const engines = new Map();
function engineFor(w, h) {
  const k = `${w}x${h}`;
  if (!engines.has(k)) engines.set(k, createEngine(w, h));
  return engines.get(k);
}

// ----------------------------------------------------------------- subjects
// A "subject" is whatever stands on the plinth: { group, height, radius }.
function buildSubject(spec, rand) {
  if (spec.kind === "set") return buildSet(spec, rand);
  return buildProduct(spec, rand);
}

// Gift set: a tall carton at the back (its title sits high, above the
// products), the items in a row in front of it. Items are spaced by their
// real widths so they never overlap, and the carton is sized to the row.
function buildSet(spec, rand) {
  const g = new THREE.Group();
  const gap = 0.1;
  const subs = spec.items.map((it) => {
    const sub = buildProduct({ ...it, label: it.label ?? { name: "", type: "", volume: "" } }, rand);
    const s = (it.height ?? 0.95) / sub.height;
    sub.group.scale.setScalar(s);
    return { sub, r: sub.radius * s };
  });
  const rowW = subs.reduce((acc, x) => acc + 2 * x.r, 0) + gap * (subs.length - 1);
  const cw = Math.max(1.5, rowW + 0.5);
  const ch = 1.75;
  const carton = buildProduct(
    {
      kind: "carton",
      body: spec.cartonBody ?? "#f2e6e0",
      ink: spec.ink,
      accent: spec.accent,
      label: spec.label,
      W: cw,
      H: ch,
      D: 0.5,
      labelY: 0.76,
      labelH: 0.3,
      labelW: Math.min(0.62, 1.1 / cw + 0.1),
    },
    rand,
  );
  carton.group.position.set(0, 0, -0.45);
  g.add(carton.group);
  const mid = (subs.length - 1) / 2;
  let x = -rowW / 2;
  subs.forEach(({ sub, r }, i) => {
    x += r;
    sub.group.position.set(x, 0, 0.3 + (i % 2) * 0.1);
    sub.group.rotation.y = (i - mid) * -0.14;
    g.add(sub.group);
    x += r + gap;
  });
  shadowed(g);
  return { group: g, height: ch, radius: cw / 2 + 0.1 };
}

// Typical standing height of each packaging kind in a lineup, so a jar isn't
// blown up to the height of a tube. A spec can override with lineupHeight.
const LINEUP_HEIGHT = { jar: 0.8, tube: 1.25, dropper: 1.3, bottle: 1.25, flacon: 1.2, roundPerfume: 1.3, lipstick: 1.2, mascara: 1.45, tin: 0.5, diffuser: 1.5, candle: 0.6, palette: 0.9, set: 1.15 };

// Several products standing in a row (category covers), laid out by their real
// widths. The middle ones step forward, the outer ones back. With `stagger`
// the row folds into a shallow V: neighbours overlap in depth, which keeps
// wide items (gift sets) from stretching the picture sideways.
function buildLineup(items, rand, stagger = false) {
  const g = new THREE.Group();
  const gap = stagger ? 0.02 : 0.24;
  const subs = items.map((spec) => {
    const sub = buildSubject(spec, rand);
    const s = Math.min(1.7, (spec.lineupHeight ?? LINEUP_HEIGHT[spec.kind] ?? 1.2) / sub.height);
    sub.group.scale.setScalar(s);
    return { sub, r: sub.radius * s };
  });
  const k = stagger ? 0.92 : 1;
  const total = subs.reduce((acc, x) => acc + 2 * x.r * k, 0) + gap * (subs.length - 1);
  const mid = (subs.length - 1) / 2;
  let x = -total / 2;
  subs.forEach(({ sub, r }, i) => {
    x += r * k;
    const off = Math.abs(i - mid);
    sub.group.position.set(x, 0, stagger ? 0.5 - off * 0.8 : off < 0.6 ? 0.34 : -0.1);
    sub.group.rotation.y = (i - mid) * (stagger ? -0.2 : -0.16);
    g.add(sub.group);
    x += r * k + gap;
  });
  return { group: g, height: 1.4, radius: total / 2, width: total };
}

// ------------------------------------------------------------------ framing
// Places the camera so that `box` fills fitW of the picture's width or fitH of
// its height, whichever is the tighter constraint.
function frame(camera, box, { fov, aspect, fitW, fitH, elev, yaw, bias = 0 }) {
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const tanV = Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  const tanH = tanV * aspect;
  const dist = Math.max(size.y / fitH / (2 * tanV), size.x / fitW / (2 * tanH)) + size.z / 2;
  const e = THREE.MathUtils.degToRad(elev);
  const a = THREE.MathUtils.degToRad(yaw);
  const target = center.clone();
  target.y += size.y * bias;
  camera.position.set(
    target.x + dist * Math.sin(a) * Math.cos(e),
    target.y + dist * Math.sin(e),
    target.z + dist * Math.cos(a) * Math.cos(e),
  );
  camera.lookAt(target);
  return { target, dist };
}

function disposeScene(scene) {
  scene.traverse((o) => {
    o.geometry?.dispose?.();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      for (const v of Object.values(m)) if (v && v.isTexture) v.dispose();
      m.dispose?.();
    }
    o.dispose?.(); // Reflector
  });
  scene.environment?.dispose?.();
  scene.background?.dispose?.();
}

// ------------------------------------------------------- floor, wall, light
// Everything that is the same for every kind of picture.
function setUpStage(scene, eng, { look, view, spec, id, reach }) {
  const W = eng.width;
  const H = eng.height;
  scene.add(makeFloor({ color: look.floor }));
  scene.add(makeMirrorFloor(W, H, { strength: spec.mirror ?? 0.32, plinthRadius: reach, fade: 2.6 }));
  scene.background = makeBackdrop(W, H, {
    top: look.backTop,
    mid: look.backMid,
    floor: look.backFloor,
    glow: look.glow,
    glowAlpha: spec.glowAlpha ?? 0.5,
    glowX: view.glowX,
    goboColor: look.gobo,
    seed: hashString(id),
  });
  // Liquid shows the wall behind it: hand it the backdrop and the picture size.
  liquidUniforms.tBack.value = scene.background;
  liquidUniforms.uRes.value.set(W, H);
  scene.environment = makeEnvironment(eng.renderer, { tint: look.rim });
  scene.environmentIntensity = spec.env ?? 0.6;

  const key = new THREE.SpotLight("#fff4ea", spec.key ?? 3.2, 0, 0.62, 1, 0);
  const keyBase = new THREE.Vector3(...view.key);
  key.position.copy(keyBase);
  key.target.position.set(0, 0.5, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 3;
  key.shadow.camera.far = 24;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.025;
  const rim = new THREE.DirectionalLight(look.rim, 2.2);
  rim.position.set(...view.rim);
  scene.add(key, key.target, rim);
  return { key, keyBase };
}

// ------------------------------------------------------------------ compose
function composeProduct(job, eng) {
  const spec = job.spec;
  const rand = mulberry32(hashString(job.id));
  const view = VIEWS[job.view ?? 1];
  const look = makeLook(spec.look);
  const W = eng.width;
  const H = eng.height;
  const scene = new THREE.Scene();
  const isSet = spec.kind === "set";
  const isCategory = job.kind === "category";

  // 1. the subject
  let subject;
  if (isCategory) {
    subject = buildLineup(spec.items, rand, !!spec.stagger);
  } else if (view.carton && !isSet) {
    // product + carton
    const prod = buildSubject(spec, rand);
    const cw = Math.max(0.95, prod.radius * 2.3);
    const ch = Math.min(1.7, Math.max(0.95, prod.height * 1.06));
    const carton = buildProduct(
      { kind: "carton", body: spec.cartonBody ?? spec.body, finish: "matte", ink: spec.ink, accent: spec.accent, label: spec.label, W: cw, H: ch, D: cw * 0.5 },
      rand,
    );
    const g = new THREE.Group();
    carton.group.position.set(-cw * 0.58, 0, -0.3);
    carton.group.rotation.y = 0.18;
    prod.group.position.set(cw * 0.42, 0, 0.3);
    g.add(carton.group, prod.group);
    subject = { group: g, height: Math.max(ch, prod.height), radius: cw * 0.95 };
  } else {
    subject = buildSubject(spec, rand);
  }
  subject.group.rotation.y += view.turn + (spec.turn ?? 0);

  // 2. the plinth
  const stage = isCategory ? spec.stage ?? "slab" : spec.stage ?? "cylinder";
  // A category slab is 2.7 radii wide: size it to the lineup plus a margin.
  // 'steps' narrows to 0.72 on top, so it needs a wider base to carry the product.
  const plinthR = isCategory
    ? (subject.width + 1.3) / 2.7
    : Math.max(0.72, subject.radius * 1.36 + 0.1) * (stage === "steps" ? 1.28 : 1);
  const plinth = makePlinth(stage, { color: look.plinth, radius: plinthR, height: spec.plinthH ?? (isCategory ? 0.34 : 0.42) });
  scene.add(plinth.group);
  subject.group.position.y = plinth.topY;
  scene.add(subject.group);

  // 3. dressing
  const names = (spec.props ?? []).filter((n) => (job.view === 2 ? ["droplets", "pearls", "beans", "citrus"].includes(n) : true));
  dress(names, { scene, rand, look, plinth, product: subject, view: job.view ?? 1 });

  // 4. floor, wall, light
  const { key, keyBase } = setUpStage(scene, eng, { look, view, spec, id: job.id, reach: plinth.radius });

  // 5. camera: frame the product and the top of the plinth; the rest of the
  // plinth may run off the bottom and sides, as in a product photo.
  const camera = new THREE.PerspectiveCamera(job.fov ?? 24, W / H, 0.5, 80);
  const box = new THREE.Box3().setFromObject(subject.group);
  if (view.plinth || isCategory) box.min.y = Math.min(box.min.y, plinth.topY - 0.3);
  const flat = !!(spec.flat || spec.kind === "palette" || spec.kind === "tin");
  const setLift = isSet && job.view === 3 ? 14 : 0;
  frame(camera, box, {
    fov: camera.fov,
    aspect: W / H,
    fitW: spec.fitW ?? (isCategory ? 0.82 : view.fitW),
    fitH: spec.fitH ?? (isCategory ? 0.56 : view.fitH),
    elev: view.elev + (spec.elevBoost ?? 0) + (flat ? 16 : 0) + setLift,
    yaw: view.yaw,
    bias: spec.frameBias ?? 0,
  });
  const focus = new THREE.Box3().setFromObject(subject.group).getCenter(new THREE.Vector3());
  return { scene, camera, key, keyBase, focus, view };
}

// The shop's banner: plinths of different heights in front of an arched wall,
// each carrying a hero product.
function composeHero(job, eng) {
  const spec = job.spec;
  const rand = mulberry32(hashString(job.id));
  const view = { ...VIEWS[1], ...(spec.view ?? {}) };
  const look = makeLook(spec.look);
  const W = eng.width;
  const H = eng.height;
  const scene = new THREE.Scene();

  const archW = spec.archW ?? 3.6;
  const arch = makeArch(look.arch, { width: archW, height: spec.archH ?? 4.6 });
  arch.position.set(spec.archX ?? 0, 0, spec.archZ ?? -2.6); // the arch shape is already centred on x = 0
  scene.add(arch);

  const framed = new THREE.Box3();
  let reach = 0;
  for (const it of spec.items) {
    const pl = makePlinth(it.plinth.kind, { color: look.plinth, radius: it.plinth.r, height: it.plinth.h });
    pl.group.position.set(it.x, 0, it.z);
    scene.add(pl.group);
    const sub = buildSubject(it.spec, rand);
    sub.group.scale.setScalar(it.scale ?? 1);
    sub.group.position.set(it.x, pl.topY, it.z);
    sub.group.rotation.y = it.turn ?? 0;
    scene.add(sub.group);
    // per-plinth props, placed relative to that plinth
    const g = new THREE.Group();
    g.position.set(it.x, 0, it.z);
    scene.add(g);
    dress(it.props ?? [], {
      scene: g,
      rand,
      look,
      plinth: pl,
      product: { radius: sub.radius * (it.scale ?? 1), height: sub.height * (it.scale ?? 1) },
      view: 1,
    });
    framed.union(new THREE.Box3().setFromObject(sub.group));
    framed.union(new THREE.Box3().setFromObject(pl.group));
    reach = Math.max(reach, Math.abs(it.x) + it.plinth.r);
  }
  // leafy branches far out on both sides
  dress(spec.props ?? [], { scene, rand, look, plinth: { topY: 0, radius: reach * 0.8 }, product: { radius: 0.5, height: 1 }, view: 1 });

  const { key, keyBase } = setUpStage(scene, eng, { look, view, spec, id: job.id, reach });
  const camera = new THREE.PerspectiveCamera(job.fov ?? 24, W / H, 0.5, 80);
  frame(camera, framed, {
    fov: camera.fov,
    aspect: W / H,
    fitW: spec.fitW ?? 0.8,
    fitH: spec.fitH ?? 0.7,
    elev: spec.elev ?? 7,
    yaw: spec.yaw ?? 0,
    bias: spec.frameBias ?? 0.04,
  });
  const focus = framed.getCenter(new THREE.Vector3());
  return { scene, camera, key, keyBase, focus, view };
}

window.shopArt = {
  async render(job) {
    const t0 = performance.now();
    const [w, h] = job.size ?? SIZES[job.kind];
    const eng = engineFor(w, h);
    const { scene, camera, key, keyBase, focus, view } = (job.kind === "hero" ? composeHero : composeProduct)(job, eng);

    const t = keyBase.clone().sub(key.target.position).normalize();
    const s1 = new THREE.Vector3().crossVectors(t, new THREE.Vector3(0, 1, 0)).normalize();
    const s2 = new THREE.Vector3().crossVectors(t, s1).normalize();
    const lightSize = 2.4;

    const canvas = eng.render(scene, camera, {
      samples: job.samples ?? 64,
      aperture: view.aperture * (job.kind === "product" ? 1 : 0.8),
      focus,
      onSample(i, u, v) {
        const [dx, dy] = diskSample(u, v);
        key.position.copy(keyBase).addScaledVector(s1, dx * lightSize).addScaledVector(s2, dy * lightSize);
      },
    });
    const url = finish(canvas, {
      format: job.png ? "image/png" : "image/webp",
      quality: job.quality ?? 0.92,
      seed: hashString(job.id),
    });
    disposeScene(scene);
    console.log(`render ${job.id} ${Math.round(performance.now() - t0)} ms`);
    return url;
  },
};
window.shopArtReady = true;
