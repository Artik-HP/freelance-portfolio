// Studio building blocks shared by every Lumora picture: profiles for
// turned objects (bottles, jars, caps), materials, a softbox-lit environment,
// the painted backdrop, the floor and printed labels.
import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import { mulberry32 } from "./engine.js";

const V2 = (x, y) => new THREE.Vector2(x, y);

// ---------------------------------------------------------------- profiles
// A polyline [r, y] with rounded corners. radii[i] is the fillet at vertex i
// (0 = sharp). Every real moulded object has softened edges; a perfectly sharp
// edge is the first thing that makes a render look like a render.
export function roundPoly(pts, radii = [], steps = 10) {
  const out = [V2(pts[0][0], pts[0][1])];
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = V2(...pts[i - 1]);
    const p1 = V2(...pts[i]);
    const p2 = V2(...pts[i + 1]);
    const r = radii[i] ?? 0;
    if (!r) {
      out.push(p1);
      continue;
    }
    const d1 = p1.clone().sub(p0);
    const d2 = p2.clone().sub(p1);
    const rr = Math.min(r, d1.length() * 0.499, d2.length() * 0.499);
    const a = p1.clone().addScaledVector(d1.normalize(), -rr);
    const b = p1.clone().addScaledVector(d2.normalize(), rr);
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      out.push(V2(u * u * a.x + 2 * u * t * p1.x + t * t * b.x, u * u * a.y + 2 * u * t * p1.y + t * t * b.y));
    }
  }
  const last = pts[pts.length - 1];
  out.push(V2(last[0], last[1]));
  return out;
}

// The seam of a lathe starts at phi = 0, which is the front (+z). Starting at
// π puts it at the back, where it can never show.
export function lathe(pts, radii, { segments = 128, steps = 10 } = {}) {
  return new THREE.LatheGeometry(roundPoly(pts, radii, steps), segments, Math.PI, Math.PI * 2);
}

// Smooth S-curve through control points (r, y): shoulders of bottles etc.
export function curve(points, divisions = 48) {
  const c = new THREE.SplineCurve(points.map(([r, y]) => V2(r, y)));
  return c.getPoints(divisions);
}

// ---------------------------------------------------------------- materials
const phys = (o) => new THREE.MeshPhysicalMaterial(o);

export const mat = {
  // Satin plastic, the body of most jars and tubes.
  plastic: (color, o = {}) => phys({ color, roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.2, ...o }),
  // Glossy lacquer: caps, lipstick cases.
  gloss: (color, o = {}) => phys({ color, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.04, ...o }),
  // Chalky matte: plinths, soft-touch packaging.
  matte: (color, o = {}) => phys({ color, roughness: 0.88, ...o }),
  metal: (color, o = {}) => phys({ color, metalness: 1, roughness: 0.26, ...o }),
  // Clear / tinted glass. Needs something behind it to refract.
  glass: (tint = 0xffffff, o = {}) =>
    phys({
      color: 0xffffff,
      transmission: 1,
      roughness: 0.03,
      ior: 1.5,
      thickness: 0.55,
      attenuationColor: new THREE.Color(tint),
      attenuationDistance: 0.9,
      specularIntensity: 1,
      ...o,
    }),
  // Frosted glass: the same, but scattering.
  frosted: (tint = 0xffffff, o = {}) =>
    phys({
      color: 0xffffff,
      transmission: 1,
      roughness: 0.42,
      ior: 1.45,
      thickness: 0.7,
      attenuationColor: new THREE.Color(tint),
      attenuationDistance: 0.7,
      ...o,
    }),
  // The liquid inside a glass bottle. See liquidMaterial() in products.js.
  liquid: (color, o = {}) => phys({ color, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, ...o }),
};

// Shared between every liquid material: the painted backdrop (so liquid can
// show the wall behind it) and the size of the picture.
export const liquidUniforms = {
  tBack: { value: null },
  uRes: { value: new THREE.Vector2(1, 1) },
};

// Liquid has to be *opaque* to three.js — only opaque objects are refracted by
// the transmissive glass around them, and a transmissive liquid would simply
// vanish behind its own bottle. So it is faked: the fragment shader replaces
// the lit diffuse colour with the wall behind it (looked up in screen space,
// where the backdrop is drawn), tinted by the liquid's colour, brightened the
// way light scatters through a thin layer, and glowing towards the edges.
export function patchLiquid(material, { gain = 1.15, glow = 0.55, mix = 0.82 } = {}) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.tBack = liquidUniforms.tBack;
    shader.uniforms.uRes = liquidUniforms.uRes;
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform sampler2D tBack;\nuniform vec2 uRes;\nvoid main() {")
      .replace(
        "vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;",
        /* glsl */ `
        {
          vec3 nrm = normalize( normal );
          vec3 vdir = normalize( vViewPosition );
          float edge = pow( 1.0 - saturate( dot( nrm, vdir ) ), 1.7 );
          // look up the wall behind this pixel, nudged by the surface normal
          // the way a curved liquid surface bends what's behind it
          vec3 wall = texture2D( tBack, gl_FragCoord.xy / uRes + nrm.xy * 0.028 ).rgb;
          vec3 body = diffuseColor.rgb * ( 0.42 + ${gain.toFixed(2)} * wall );
          vec3 lit = body + diffuseColor.rgb * edge * ${glow.toFixed(2)};
          totalDiffuse = mix( totalDiffuse, lit, ${mix.toFixed(2)} );
        }
        vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;`,
      );
  };
  material.customProgramCacheKey = () => `lumora-liquid-${gain}-${glow}-${mix}`;
  return material;
}

// ------------------------------------------------------------- environment
// A virtual photo studio: a dim room with a few emitters. Glossy surfaces
// reflect these, which is where the long white highlights on bottles come from.
export function makeEnvironment(renderer, { tint = "#ffe4ee", warm = "#fff3e2" } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.2, 0.19, 0.21);
  const emit = (w, h, pos, color, k) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }),
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  emit(12, 12, [0, 9, 1], "#ffffff", 3.2); // overhead softbox
  emit(3, 13, [-8, 3, 4], warm, 7); // key strip, camera-left
  emit(1.5, 13, [8, 3, 1], tint, 5); // narrow rim strip, camera-right
  emit(14, 2.4, [0, 3, -9], "#ffffff", 3.5); // back bar
  emit(16, 8, [0, 2, 10], "#ffffff", 0.8); // fill behind the camera
  emit(14, 14, [0, -3.5, 0], tint, 0.6); // floor bounce
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(scene, 0.015);
  pmrem.dispose();
  scene.traverse((o) => {
    o.geometry?.dispose?.();
    o.material?.dispose?.();
  });
  return rt.texture;
}

// ---------------------------------------------------------------- backdrop
// The wall behind the product is painted in 2-D and used as the scene
// background (it's screen-aligned, so it never shows seams or perspective).
// Soft gradient + a pool of light behind the product + dappled light + bokeh.
export function makeBackdrop(w, h, p) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  const rand = mulberry32(p.seed ?? 7);

  const base = g.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, p.top);
  base.addColorStop(0.5, p.mid);
  base.addColorStop(1, p.floor ?? p.top);
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);

  // Pool of light behind the product.
  const cx = w * (p.glowX ?? 0.5);
  const cy = h * (p.glowY ?? 0.44);
  const glow = g.createRadialGradient(cx, cy, 0, cx, cy, w * 0.95);
  glow.addColorStop(0, p.glow);
  glow.addColorStop(0.45, p.glowMid ?? p.glow);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  g.save();
  g.globalAlpha = p.glowAlpha ?? 0.6;
  g.globalCompositeOperation = "screen";
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
  g.restore();

  // Dappled light: soft leaf-shaped patches, as if a window with plants sits
  // just out of frame.
  if (p.gobo !== false) {
    g.save();
    g.globalCompositeOperation = "screen";
    g.filter = `blur(${Math.round(w * 0.022)}px)`;
    const n = p.goboCount ?? 11;
    for (let i = 0; i < n; i++) {
      const x = w * (0.02 + rand() * 0.62);
      const y = h * (0.02 + rand() * 0.5);
      const len = w * (0.1 + rand() * 0.2);
      g.save();
      g.translate(x, y);
      g.rotate(-0.9 + rand() * 1.1);
      g.globalAlpha = (p.goboAlpha ?? 0.16) * (0.5 + rand() * 0.8);
      g.fillStyle = p.goboColor ?? "#fff1e8";
      g.beginPath();
      g.moveTo(-len, 0);
      g.quadraticCurveTo(0, -len * 0.42, len, 0);
      g.quadraticCurveTo(0, len * 0.42, -len, 0);
      g.fill();
      g.restore();
    }
    g.restore();
  }

  // Bokeh: out-of-focus lights.
  g.save();
  g.globalCompositeOperation = "screen";
  const nb = p.bokeh ?? 16;
  for (let i = 0; i < nb; i++) {
    const x = rand() * w;
    const y = rand() * h * 0.78;
    const r = w * (0.02 + rand() * rand() * 0.07);
    const d = g.createRadialGradient(x, y, 0, x, y, r);
    const a = (p.bokehAlpha ?? 0.1) * (0.4 + rand());
    d.addColorStop(0, `rgba(255,255,255,${a * 0.5})`);
    d.addColorStop(0.82, `rgba(255,248,240,${a})`);
    d.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = d;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ------------------------------------------------------------------- floor
// A disc that fades to nothing at its rim, so it melts into the backdrop but
// still catches the product's shadow and the pool of light.
export function makeFloor({ color, radius = 7, roughness = 0.62 }) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
  const r = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  r.addColorStop(0, "#fff");
  r.addColorStop(0.42, "#fff");
  r.addColorStop(1, "#000");
  g.fillStyle = r;
  g.fillRect(0, 0, 512, 512);
  const alpha = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 96),
    new THREE.MeshStandardMaterial({ color, roughness, alphaMap: alpha, transparent: true }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}

// ------------------------------------------------------------------ labels
// Printed artwork wrapped around a cylinder. `draw(ctx, w, h)` paints on a
// transparent canvas; the label mesh is a hair larger than the body so it
// reads as ink on the surface.
export function labelMesh({ radius, height, arc, y = 0, draw, px = 2048, rough = 0.5 }) {
  const w = px;
  const h = Math.round((px * height) / (radius * arc));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(radius + 0.0025, radius + 0.0025, height, 128, 1, true, -arc / 2, arc),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: rough, metalness: 0, depthWrite: false }),
  );
  m.position.y = y;
  return m;
}

// ------------------------------------------------------------ glossy floor
// Planar mirror, drawn *additively* over the floor and faded with distance
// from the plinth — the way a lacquered studio floor reflects a bottle: sharp
// at the contact edge, softer and fainter further away.
const MIRROR_SHADER = {
  name: "LumoraMirror",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uStrength: { value: 0.35 },
    uBlur: { value: 0.004 },
    uFade: { value: 2.4 },
    uRadius: { value: 1 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorld;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uBlur;
    uniform float uFade;
    uniform float uRadius;
    varying vec4 vUv;
    varying vec3 vWorld;
    void main() {
      vec2 uv = vUv.xy / vUv.w;
      float d = max(0.0, length(vWorld.xz) - uRadius);
      float blur = uBlur * (0.35 + d);
      vec3 sum = vec3(0.0);
      // 13 taps on a golden-angle spiral: a cheap, even disc blur.
      for (int i = 0; i < 13; i++) {
        float a = float(i) * 2.399963;
        float r = sqrt((float(i) + 0.5) / 13.0);
        sum += texture2D(tDiffuse, uv + vec2(cos(a), sin(a)) * r * blur).rgb;
      }
      sum /= 13.0;
      float fade = pow(1.0 - smoothstep(0.0, uFade, d), 1.5);
      gl_FragColor = vec4(sum * uStrength * fade, 1.0);
    }
  `,
};

export function makeMirrorFloor(width, height, { strength = 0.35, plinthRadius = 1, fade = 2.4, size = 14 } = {}) {
  const mirror = new Reflector(new THREE.PlaneGeometry(size, size), {
    textureWidth: width,
    textureHeight: height,
    multisample: 0,
    clipBias: 0.003,
    shader: MIRROR_SHADER,
  });
  mirror.material.uniforms.uStrength.value = strength;
  mirror.material.uniforms.uRadius.value = plinthRadius;
  mirror.material.uniforms.uFade.value = fade;
  mirror.material.transparent = true;
  mirror.material.blending = THREE.AdditiveBlending;
  mirror.material.depthWrite = false;
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.y = 0.0006;
  mirror.renderOrder = 2;

  // The reflection pass must see only the objects, not the painted backdrop:
  // the backdrop is already behind the floor, and reflecting it would just
  // wash the floor out.
  const original = mirror.onBeforeRender;
  mirror.onBeforeRender = function (renderer, scene, camera, ...rest) {
    const bg = scene.background;
    const prevColor = renderer.getClearColor(new THREE.Color());
    const prevAlpha = renderer.getClearAlpha();
    scene.background = null;
    renderer.setClearColor(0x000000, 0);
    original.call(this, renderer, scene, camera, ...rest);
    scene.background = bg;
    renderer.setClearColor(prevColor, prevAlpha);
  };
  return mirror;
}

// Marks every mesh as casting/receiving shadows. Printed labels (transparent)
// and anything flagged userData.noCast (glass: a bottle's shadow is carried by
// the opaque liquid inside it, not by the clear shell) don't cast.
export function shadowed(obj, cast = true, receive = true) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = cast && !o.material.transparent && !o.userData.noCast;
      o.receiveShadow = receive;
    }
  });
  return obj;
}
