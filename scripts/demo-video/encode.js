// In-page video encoder for the /demo videos. The driver (generate.mjs) screenshots
// each frame of the scene and hands the PNG to frame(); the browser's own WebCodecs
// encoders turn the frames into H.264 (MP4) and VP9 (WebM), and mediabunny packs the
// encoded packets into the two containers. No ffmpeg involved.
import { BufferTarget, CanvasSource, Mp4OutputFormat, Output, QUALITY_LOW, QUALITY_MEDIUM, WebMOutputFormat } from "mediabunny";

let canvas;
let ctx;
let fps = 30;
let tracks = [];

const FORMATS = {
  // H.264 plays everywhere (Safari/iOS included). The presets are the lowest that still
  // keep 14px UI text crisp: a clip of mostly static panels does not need more.
  mp4: () => ({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), codec: "avc", quality: QUALITY_MEDIUM }),
  // VP9 in WebM for Chrome and Firefox builds that cannot decode H.264.
  webm: () => ({ format: new WebMOutputFormat(), codec: "vp9", quality: QUALITY_LOW }),
};

export const encoder = {
  async start({ width, height, frameRate, formats }) {
    fps = frameRate;
    canvas = new OffscreenCanvas(width, height);
    ctx = canvas.getContext("2d", { alpha: false });
    tracks = [];
    for (const name of formats) {
      const { format, codec, quality } = FORMATS[name]();
      const output = new Output({ format, target: new BufferTarget() });
      // One key frame a second: a short clip that can be scrubbed.
      const source = new CanvasSource(canvas, { codec, quality, keyFrameInterval: 1 });
      output.addVideoTrack(source, { frameRate });
      await output.start();
      tracks.push({ name, output, source });
    }
  },

  async frame(pngBase64, index) {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${pngBase64}`)).blob());
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    for (const { source } of tracks) await source.add(index / fps, 1 / fps);
  },

  async finish() {
    const files = {};
    for (const { name, output } of tracks) {
      await output.finalize();
      const bytes = new Uint8Array(output.target.buffer);
      // base64 in chunks: String.fromCharCode(...bytes) would overflow the call stack
      let binary = "";
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      files[name] = btoa(binary);
    }
    tracks = [];
    return files;
  },
};
