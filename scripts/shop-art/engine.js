// Offline renderer for the Lumora catalogue pictures.
//
// Why accumulation: WebGL draws one hard-edged frame at a time. A studio photo
// has soft shadows, a soft background and clean edges — all of which are just
// *averages over many slightly different frames*. So every picture is rendered
// N times with a jittered camera (sub-pixel → anti-aliasing, lens aperture →
// depth of field) and a jittered key light (area light → soft penumbra), and
// the frames are averaged in linear float space before tone mapping.
import * as THREE from "three";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

// Low-discrepancy sequence: evenly spread jitter, no clumps.
export function halton(index, base) {
  let f = 1;
  let r = 0;
  let i = index;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

export function diskSample(u, v) {
  const r = Math.sqrt(u);
  const t = Math.PI * 2 * v;
  return [r * Math.cos(t), r * Math.sin(t)];
}

// Seeded PRNG so a picture is reproducible.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

const BLEND_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
// Running average: acc' = mix(acc, new, 1/(n+1)). Avoids float blending, which
// needs an extension that not every GPU exposes.
const BLEND_FRAG = /* glsl */ `
  uniform sampler2D tAcc;
  uniform sampler2D tNew;
  uniform float weight;
  varying vec2 vUv;
  void main() {
    gl_FragColor = mix(texture2D(tAcc, vUv), texture2D(tNew, vUv), weight);
  }
`;

export function createEngine(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false, // the accumulation below does it better
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // Khronos "PBR Neutral": keeps pastel product colours true instead of
  // pushing them towards the filmic look ACES gives.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const floatRT = () =>
    new THREE.WebGLRenderTarget(width, height, {
      type: THREE.FloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: false,
    });
  const frameRT = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: 0,
  });
  let accRead = floatRT();
  let accWrite = floatRT();
  const blendMat = new THREE.ShaderMaterial({
    uniforms: { tAcc: { value: null }, tNew: { value: null }, weight: { value: 1 } },
    vertexShader: BLEND_VERT,
    fragmentShader: BLEND_FRAG,
    depthTest: false,
    depthWrite: false,
  });
  const blendQuad = new FullScreenQuad(blendMat);
  const output = new OutputPass();

  // scene: THREE.Scene; camera: PerspectiveCamera.
  // opts.samples        frames to average
  // opts.aperture       lens radius in world units (0 = everything sharp)
  // opts.focus          Vector3 the lens is focused on
  // opts.onSample(i,u,v) called before every frame with a 2-D low-discrepancy
  //                     point in [0,1)² — used to jitter the area light.
  function render(scene, camera, opts = {}) {
    const { samples = 32, aperture = 0, focus = new THREE.Vector3(), onSample } = opts;
    const basePos = camera.position.clone();
    const baseUp = camera.up.clone();
    camera.lookAt(focus);
    camera.updateMatrixWorld();
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);

    // Start from black so the first sample has weight 1.
    renderer.setRenderTarget(accRead);
    renderer.setClearColor(0x000000, 1);
    renderer.clear();

    for (let i = 0; i < samples; i++) {
      // Sub-pixel jitter for anti-aliasing.
      camera.setViewOffset(width, height, halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5, width, height);
      // Lens aperture for depth of field.
      if (aperture > 0) {
        const [ax, ay] = diskSample(halton(i + 1, 5), halton(i + 1, 7));
        camera.position.copy(basePos).addScaledVector(right, ax * aperture).addScaledVector(up, ay * aperture);
        camera.up.copy(baseUp);
        camera.lookAt(focus);
      }
      camera.updateMatrixWorld();
      onSample?.(i, halton(i + 1, 11), halton(i + 1, 13));

      renderer.setRenderTarget(frameRT);
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.render(scene, camera);

      blendMat.uniforms.tAcc.value = accRead.texture;
      blendMat.uniforms.tNew.value = frameRT.texture;
      blendMat.uniforms.weight.value = 1 / (i + 1);
      renderer.setRenderTarget(accWrite);
      blendQuad.render(renderer);
      [accRead, accWrite] = [accWrite, accRead];
    }

    camera.clearViewOffset();
    camera.position.copy(basePos);
    camera.up.copy(baseUp);

    // Tone mapping + sRGB happen once, on the averaged linear image.
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.setRenderTarget(null);
    output.renderToScreen = true;
    output.render(renderer, null, accRead);
    return canvas;
  }

  function dispose() {
    frameRT.dispose();
    accRead.dispose();
    accWrite.dispose();
    blendMat.dispose();
    output.dispose();
    renderer.dispose();
  }

  return { renderer, canvas, render, dispose, width, height };
}

// Last step in 2-D: soft vignette, film grain / dither (kills banding in the
// smooth gradients, which WebP would otherwise turn into visible stripes), and
// encode.
export function finish(source, { vignette = 0.28, grain = 1.6, format = "image/webp", quality = 0.86, seed = 1 } = {}) {
  const w = source.width;
  const h = source.height;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const ctx = out.getContext("2d");
  ctx.drawImage(source, 0, 0);
  if (vignette > 0) {
    const g = ctx.createRadialGradient(w / 2, h * 0.46, Math.min(w, h) * 0.35, w / 2, h * 0.46, Math.hypot(w, h) * 0.62);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(0,0,0,${vignette})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  if (grain > 0) {
    const rand = mulberry32(seed);
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      // Triangular noise, same value on all channels: luminance grain, no colour speckle.
      const n = (rand() + rand() - 1) * grain;
      d[i] += n;
      d[i + 1] += n;
      d[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);
  }
  return out.toDataURL(format, quality);
}
