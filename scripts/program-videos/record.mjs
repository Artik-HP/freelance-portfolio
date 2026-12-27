//   node scripts/program-videos/record.mjs <slug>
// Runs scenarios/<slug>.mjs against the real program and leaves the raw
// recording in RECORDINGS (default: the system temp folder).
import { tmpdir } from "node:os";
import path from "node:path";
import { createRecording } from "./recorder.mjs";

export const RECORDINGS = path.resolve(process.env.RECORDINGS ?? path.join(tmpdir(), "program-videos"));
const slug = process.argv[2];
const scenario = await import(`./scenarios/${slug}.mjs`);
const recording = await createRecording(path.join(RECORDINGS, slug), { slug, layout: scenario.layout ?? "window" });
let page;
try {
  await scenario.run(recording, (p) => {
    page = p;
    p.setDefaultTimeout(8000);
  });
  const { rec } = recording;
  const cut = rec.cuts.reduce((s, [a, b]) => s + b - a, 0);
  console.log(`${slug}: ${(rec.end - rec.start - cut).toFixed(1)}s, ${rec.frames.length} frames, steps: ${rec.steps.map((s) => `${s.id}@${(s.t - rec.start).toFixed(1)}`).join(" ")}`);
  process.exit(0);
} catch (error) {
  console.error(`${slug}: ${error.message.slice(0, 900)}\n${error.stack.split("\n").filter((l) => l.includes("scenarios")).join("\n")}`);
  await page?.screenshot({ path: path.join(RECORDINGS, `${slug}-failed.png`) }).catch(() => {});
  process.exit(1);
}
