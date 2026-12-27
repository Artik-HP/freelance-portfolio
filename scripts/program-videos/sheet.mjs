//   node scripts/program-videos/sheet.mjs <slug> [columns] [every]
// Contact sheet of the assembled video: one picture every few seconds, to
// check a recording without watching it.
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { tmpdir } from "node:os";
import sharp from "sharp";
import { openStage } from "./browser-stage.mjs";
const recordings = path.resolve(process.env.RECORDINGS ?? path.join(tmpdir(), "program-videos"));
const [slug, columns = 3, every = 4] = process.argv.slice(2);
const { page, close } = await openStage(recordings);
const { duration } = await page.evaluate((s) => window.stage.load(s), slug);
const tiles = [];
for (let t = Number(every) / 2; t < duration; t += Number(every)) {
  const b64 = await page.evaluate((t) => window.stage.picture(t), t);
  tiles.push(await sharp(Buffer.from(b64, "base64")).resize(760).toBuffer());
}
const h = 428, w = 760;
const out = path.join(recordings, `${slug}-sheet.jpg`);
await writeFile(out, await sharp({ create: { width: w * columns, height: h * Math.ceil(tiles.length / columns), channels: 3, background: "#000" } })
  .composite(tiles.map((input, i) => ({ input, left: (i % columns) * w, top: Math.floor(i / columns) * h }))).jpeg({ quality: 85 }).toBuffer());
console.log(out, duration.toFixed(1));
await close();
