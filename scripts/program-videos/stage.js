// In-page half of compose.mjs: puts the recorded frames of a program into a
// 1600×900 picture (background, window or phone, pointer) and encodes it with
// the browser's own WebCodecs, the same way as scripts/demo-video/encode.js.
// The picture carries no words of its own: captions are separate WebVTT tracks,
// one per site language, and the layouts keep a free place for them.
import { ALL_FORMATS, BlobSource, BufferTarget, CanvasSource, Input, Mp4OutputFormat, Output, VideoSampleSink } from "mediabunny";

const W = 1600;
const H = 900;
const canvas = new OffscreenCanvas(W, H);
const ctx = canvas.getContext("2d", { alpha: false });
ctx.imageSmoothingQuality = "high";

const LAYOUT = {
  // the free band under the window is for the captions
  window: (w, h) => {
    const k = Math.min(1440 / w, 740 / h);
    return { x: (W - w * k) / 2, y: 26, w: w * k, h: h * k, r: 14, bezel: 0 };
  },
  // the phone stands in the middle, captions go to its right
  phone: (w, h) => {
    const k = 836 / h;
    return { x: (W - w * k) / 2, y: 32, w: w * k, h: h * k, r: 34, bezel: 10 };
  },
};

function background() {
  const c = new OffscreenCanvas(W, H);
  const g = c.getContext("2d");
  g.fillStyle = "#0a0b0e";
  g.fillRect(0, 0, W, H);
  for (const [x, y, r, color] of [
    [180, -80, 900, "91,140,255,.26"],
    [1540, 40, 800, "167,139,250,.2"],
    [800, 1000, 900, "53,224,196,.12"],
  ]) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${color})`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
  }
  return c;
}

const ARROW = new Path2D("M0 0v18.6l4.9-4.5 3.2 7.3 3.1-1.4-3.2-7.2 6.9-.4Z");
let rec, box, back, base, keep;

/** Output seconds → seconds of the recording, jumping over the cuts. */
function sourceTime(t) {
  for (const [from, to] of keep) {
    if (t <= to - from) return from + t;
    t -= to - from;
  }
  return keep.at(-1)[1];
}
function outputTime(s) {
  let t = 0;
  for (const [from, to] of keep) {
    if (s <= from) return t;
    if (s <= to) return t + s - from;
    t += to - from;
  }
  return t;
}
const lastBefore = (list, t) => {
  let lo = 0, hi = list.length - 1, found = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid].t <= t) { found = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return found;
};

const cache = new Map();
async function bitmap(index) {
  if (!cache.has(index)) {
    const res = await fetch(`/rec/${rec.slug}/${rec.frames[index].file}`);
    cache.set(index, await createImageBitmap(await res.blob()));
    if (cache.size > 6) {
      const [old] = cache.keys();
      cache.get(old).close();
      cache.delete(old);
    }
  }
  return cache.get(index);
}

function pointer(t) {
  if (!rec.cursor.length) return null;
  const i = lastBefore(rec.cursor, t);
  const a = rec.cursor[i];
  const b = rec.cursor[i + 1];
  if (!b || b.t - a.t > 0.2 || t < a.t) return a;
  const p = (t - a.t) / (b.t - a.t);
  return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
}

async function draw(t) {
  const s = sourceTime(t);
  const image = await bitmap(lastBefore(rec.frames, s));
  ctx.drawImage(back, 0, 0);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, box.r);
  ctx.clip();
  ctx.drawImage(image, box.x, box.y, box.w, box.h);
  ctx.restore();
  const k = box.w / rec.width;
  const at = pointer(s);
  const click = rec.clicks.findLast((c) => s >= c && s <= c + 0.5);
  if (click !== undefined) {
    const p = (s - click) / 0.5;
    const where = pointer(click) ?? rec.taps?.find((x) => x.t === click);
    if (where) {
      ctx.beginPath();
      ctx.arc(box.x + where.x * k, box.y + where.y * k, 8 + p * 26, 0, 7);
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(91,140,255,${1 - p})`;
      ctx.stroke();
      ctx.fillStyle = `rgba(91,140,255,${0.25 * (1 - p)})`;
      ctx.fill();
    }
  }
  if (at) {
    ctx.save();
    ctx.translate(box.x + at.x * k, box.y + at.y * k);
    ctx.scale(1.15, 1.15);
    ctx.shadowColor = "rgba(0,0,0,.45)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#fff";
    ctx.fill(ARROW);
    ctx.shadowColor = "transparent";
    ctx.lineWidth = 1.4;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0a0b0e";
    ctx.stroke(ARROW);
    ctx.restore();
  }
}

const base64 = async (blob) => {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
};

window.stage = {
  async load(slug) {
    rec = await (await fetch(`/rec/${slug}/recording.json`)).json();
    rec.frames.sort((a, b) => a.t - b.t);
    box = LAYOUT[rec.layout ?? "window"](rec.width, rec.height);
    // what is left of [start, end] after the cuts
    keep = [];
    let from = rec.start;
    for (const [a, b] of rec.cuts.toSorted((x, y) => x[0] - y[0])) {
      if (b <= from || a >= rec.end) continue;
      if (a > from) keep.push([from, a]);
      from = b;
    }
    if (from < rec.end) keep.push([from, rec.end]);
    base = background();
    back = base;
    const g = back.getContext("2d");
    g.shadowColor = "rgba(0,0,0,.7)";
    g.shadowBlur = 60;
    g.shadowOffsetY = 24;
    g.fillStyle = "#1b1e25";
    g.beginPath();
    g.roundRect(box.x - box.bezel, box.y - box.bezel, box.w + 2 * box.bezel, box.h + 2 * box.bezel, box.r + box.bezel);
    g.fill();
    return {
      duration: keep.reduce((sum, [a, b]) => sum + b - a, 0),
      steps: rec.steps.map((s) => ({ id: s.id, at: outputTime(s.t) })),
    };
  },
  async picture(t, quality = 0.9) {
    await draw(t);
    return base64(await canvas.convertToBlob({ type: "image/webp", quality }));
  },
  async encode(duration, fps) {
    const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target: new BufferTarget() });
    const source = new CanvasSource(canvas, { codec: "avc", bitrate: 750_000, keyFrameInterval: 4 });
    output.addVideoTrack(source, { frameRate: fps });
    await output.start();
    const frames = Math.round(duration * fps);
    for (let i = 0; i < frames; i++) {
      await draw(i / fps);
      await source.add(i / fps, 1 / fps);
    }
    await output.finalize();
    return base64(new Blob([output.target.buffer]));
  },
  /** An Android screen recording (screenrecord writes H.264) → separate frames. */
  async split(url) {
    const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(await (await fetch(url)).blob()) });
    const track = await input.getPrimaryVideoTrack();
    const small = new OffscreenCanvas(track.displayWidth, track.displayHeight);
    const g = small.getContext("2d");
    let n = 0;
    for await (const sample of new VideoSampleSink(track).samples()) {
      sample.draw(g, 0, 0);
      const t = sample.timestamp;
      sample.close();
      await window.saveFrame(n++, t, await base64(await small.convertToBlob({ type: "image/jpeg", quality: 0.93 })));
    }
    return { width: track.displayWidth, height: track.displayHeight, frames: n };
  },
};
window.stageReady = true;
