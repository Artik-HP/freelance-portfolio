//   npm run program-videos -- [slug…]      recordings → public/video
//   npm run program-videos -- --captions   only the subtitles, after a text edit
// Puts the raw recordings (record.mjs) into the picture, encodes the MP4,
// takes the poster, and writes the subtitles and manifest.json (lengths and step
// times, which the site shows).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { programVideoTexts } from "../../src/content/program-videos.ts";
import { root } from "./apps.mjs";
import { openStage } from "./browser-stage.mjs";

const FPS = 30;
const out = path.join(root, "public/video");
const recordings = path.resolve(process.env.RECORDINGS ?? path.join(tmpdir(), "program-videos"));
const args = process.argv.slice(2);
const captionsOnly = args.includes("--captions");
const names = args.filter((a) => !a.startsWith("--"));
const slugs = names.length ? names : Object.keys(programVideoTexts);
const manifestPath = path.join(out, "manifest.json");
await mkdir(out, { recursive: true });
const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));

const clock = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
async function captions(slug) {
  const { steps, layout } = programVideoTexts[slug];
  const { seconds, steps: times } = manifest[slug];
  // beside the phone; in a window recording the free band is where players put subtitles anyway
  const place = layout === "phone" ? " position:82% line:40% size:33% align:center" : "";
  for (const locale of ["ru", "uk", "en"]) {
    const cues = times.map(({ id, at }, i) => {
      const text = steps.find((s) => s.id === id)?.[locale];
      return `${clock(at)} --> ${clock(times[i + 1]?.at ?? seconds)}${place}\n${text}`;
    });
    await writeFile(path.join(out, `${slug}.${locale}.vtt`), `WEBVTT\n\n${cues.join("\n\n")}\n`);
  }
}

async function build(slug) {
  const { page, close } = await openStage(recordings);
  try {
    const { duration, steps } = await page.evaluate((s) => window.stage.load(s), slug);
    const seconds = Math.floor(duration * 10) / 10;
    const [want, got] = [programVideoTexts[slug].steps, steps].map((l) => l.map((s) => s.id).join());
    if (want !== got) throw new Error(`${slug}: the texts have steps ${want}, the recording ${got}`);
    if (seconds < 30 || seconds > 90) throw new Error(`${slug}: ${seconds}s, expected 30–90`);
    // the poster: a moment into the second step, when the program is already in use
    const at = steps[1].at - 0.4;
    await writeFile(path.join(out, `${slug}.webp`), Buffer.from(await page.evaluate((t) => window.stage.picture(t, 0.82), at), "base64"));
    // H.264 only: every browser people use plays it, a second format would double the repository
    const mp4 = Buffer.from(await page.evaluate(([d, fps]) => window.stage.encode(d, fps), [seconds, FPS]), "base64");
    await writeFile(path.join(out, `${slug}.mp4`), mp4);
    manifest[slug] = { seconds, width: 1600, height: 900, bytes: mp4.length, steps: steps.map((s) => ({ id: s.id, at: Math.round(s.at * 10) / 10 })) };
    console.log(`${slug}: ${seconds}s, ${(mp4.length / 1e6).toFixed(1)} MB`);
  } finally {
    await close();
  }
}

if (!captionsOnly) {
  const queue = [...slugs];
  const failed = [];
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let slug; (slug = queue.shift()); ) await build(slug).catch((e) => failed.push(e.message));
  }));
  const ordered = Object.fromEntries(Object.keys(programVideoTexts).filter((s) => manifest[s]).map((s) => [s, manifest[s]]));
  await writeFile(manifestPath, JSON.stringify(ordered, null, 2) + "\n");
  for (const message of failed) console.error(message);
  if (failed.length) process.exitCode = 1;
}
for (const slug of slugs) if (manifest[slug]) await captions(slug);
