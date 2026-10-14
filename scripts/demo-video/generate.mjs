// Renders the /demo videos (scenes/*.js) and writes them to public/demo as
// <scene>.mp4, <scene>.webm and a poster <scene>.webp.
//
//   npm run demo-video                 — all scenes
//   npm run demo-video -- excel-agent  — only the listed scenes
//
// Env:
//   DEMO_VIDEO_FORMATS=mp4,webm   which containers to write (default both)
//   DEMO_VIDEO_OUT=<dir>          write somewhere else (previews)
//   DEMO_VIDEO_AT=1.5,6,11        no video: only screenshot the scene at these
//                                 seconds (<out>/_at-<scene>-<t>.png) — for
//                                 looking at a scene while it is being written
//   DEMO_VIDEO_CHANNEL=chrome     use an installed browser instead of
//                                 Playwright's Chromium
//
// How it works: every scene is a pure function of time (scenes/common.js), so a
// frame is "set t, take a screenshot". The screenshot goes to encode.js running
// in the same page, where the browser's WebCodecs encoders (H.264, VP9) and
// mediabunny make the files. 1280×720, 30 fps, silent. H.264 encoding needs a
// Chromium whose WebCodecs can encode it (Windows and macOS do; a Linux build
// without it will fail on `mp4` — use DEMO_VIDEO_FORMATS=webm there).
import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = process.env.DEMO_VIDEO_OUT ? path.resolve(process.env.DEMO_VIDEO_OUT) : path.join(root, "public/demo");
const formats = (process.env.DEMO_VIDEO_FORMATS ?? "mp4,webm").split(",");
const at = process.env.DEMO_VIDEO_AT?.split(",").map(Number);
const SCENES = ["excel-agent", "telegram-bot", "ai-assistant"];
const wanted = process.argv.slice(2);
const unknown = wanted.filter((id) => !SCENES.includes(id));
if (unknown.length) throw new Error(`Unknown scene: ${unknown.join(", ")}. Known: ${SCENES.join(", ")}`);

const WIDTH = 1280;
const HEIGHT = 720;
const FPS = 30;

// ---- a tiny static server: the page needs a secure context (localhost is one)
// for WebCodecs, and mediabunny lives in node_modules.
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json" };
const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = decodeURIComponent(url.pathname);
  const file = pathname.startsWith("/vendor/mediabunny/")
    ? path.join(root, "node_modules/mediabunny/dist/bundles", pathname.slice("/vendor/mediabunny/".length))
    : path.join(here, pathname === "/" ? "stage.html" : pathname);
  // never serve anything outside the two roots
  if (!file.startsWith(here) && !file.startsWith(path.join(root, "node_modules/mediabunny"))) {
    res.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: process.env.DEMO_VIDEO_CHANNEL || undefined });
try {
  await mkdir(out, { recursive: true });
  for (const id of wanted.length ? wanted : SCENES) {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => console.error(`[${id}] page error:`, e.message));
    page.on("console", (m) => m.type() === "error" && console.error(`[${id}] console:`, m.text()));
    await page.goto(`${base}/stage.html?scene=${id}`);
    await page.waitForFunction(() => window.sceneReady === true, null, { timeout: 30000 });
    const { duration, posterTime } = await page.evaluate(() => ({ duration: window.scene.duration, posterTime: window.scene.posterTime }));
    const shot = async (t) => {
      await page.evaluate((t) => window.scene.render(t), t);
      return page.screenshot({ type: "png", animations: "disabled" });
    };

    if (at) {
      for (const t of at) {
        const file = path.join(out, `_at-${id}-${t}.png`);
        await writeFile(file, await shot(t));
        console.log(path.relative(root, file));
      }
      await page.close();
      continue;
    }

    // poster: the frame people see before pressing play
    const poster = path.join(out, `${id}.webp`);
    await sharp(await shot(posterTime)).webp({ quality: 88 }).toFile(poster);
    console.log(`${path.relative(root, poster)}  poster at ${posterTime}s`);

    const frames = Math.round(duration * FPS);
    await page.evaluate((o) => window.encoder.start(o), { width: WIDTH, height: HEIGHT, frameRate: FPS, formats });
    const started = Date.now();
    for (let i = 0; i < frames; i++) {
      const png = await shot(i / FPS);
      await page.evaluate(([b64, n]) => window.encoder.frame(b64, n), [png.toString("base64"), i]);
      if (i % 60 === 59 || i === frames - 1) process.stdout.write(`\r${id}: ${i + 1}/${frames} frames (${((Date.now() - started) / 1000).toFixed(0)}s)`);
    }
    process.stdout.write("\n");
    const files = await page.evaluate(() => window.encoder.finish());
    const sizes = {};
    for (const [name, b64] of Object.entries(files)) {
      const file = path.join(out, `${id}.${name}`);
      const bytes = Buffer.from(b64, "base64");
      await writeFile(file, bytes);
      sizes[name] = bytes.length;
      console.log(`${path.relative(root, file)}  ${(bytes.length / 1024 / 1024).toFixed(2)} MB  ${duration}s`);
    }
    // manifest.json: what src/content/demo.ts shows next to each video (its length),
    // so the page can never claim a duration the file does not have
    const manifestPath = path.join(out, "manifest.json");
    let manifest = {};
    try {
      manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    } catch {
      // first run
    }
    manifest[id] = { seconds: Math.round(duration * 10) / 10, width: WIDTH, height: HEIGHT, fps: FPS, bytes: sizes, rendered: new Date().toLocaleDateString("sv-SE") };
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
