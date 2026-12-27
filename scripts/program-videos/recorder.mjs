// Records a real program window that Playwright can drive (a web page or an
// Electron window): frames come from the browser's own screencast, the pointer
// and the steps are written down next to them. Nothing is drawn here — the
// frame, the pointer and the timing are put together later by compose.mjs.
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const now = () => Date.now() / 1000;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function createRecording(dir, meta) {
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  const rec = { ...meta, frames: [], cursor: [], clicks: [], steps: [], cuts: [], start: 0, end: 0 };
  return {
    rec,
    dir,
    step(id) {
      rec.steps.push({ id, t: now() });
    },
    /** Runs fn, and leaves the time it took out of the video (loading, set-up). */
    async cut(fn) {
      const from = now();
      try {
        return await fn();
      } finally {
        rec.cuts.push([from, now()]);
      }
    },
    async save() {
      rec.end ||= now();
      await writeFile(path.join(dir, "recording.json"), JSON.stringify(rec));
    },
  };
}

/** Records `page`; `driver` has human-speed pointer and keyboard actions. */
export async function recordPage(page, recording) {
  const { rec, dir } = recording;
  const cdp = await page.context().newCDPSession(page);
  const writes = [];
  let n = 0;
  cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    const file = `${String(n++).padStart(5, "0")}.jpg`;
    rec.frames.push({ t: metadata.timestamp ?? now(), file });
    writes.push(writeFile(path.join(dir, file), Buffer.from(data, "base64")));
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });

  const size = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
  Object.assign(rec, size);
  let at = { x: size.width * 0.62, y: size.height * 0.7 };

  const driver = {
    page,
    pause: sleep,
    async start() {
      await cdp.send("Page.startScreencast", { format: "jpeg", quality: 93, everyNthFrame: 1 });
      await sleep(250);
      rec.start = now();
      rec.cursor.push({ t: rec.start, ...at });
    },
    async stop() {
      rec.end = now();
      await cdp.send("Page.stopScreencast").catch(() => {});
      await Promise.all(writes);
      await recording.save();
    },
    async moveTo(target, { dx = 0.5, dy = 0.5, ms } = {}) {
      let to = target;
      if (typeof target.boundingBox === "function") {
        await target.scrollIntoViewIfNeeded().catch(() => {});
        const box = await target.boundingBox();
        if (!box) throw new Error(`Not visible: ${target}`);
        to = { x: box.x + box.width * dx, y: box.y + box.height * dy };
      }
      const from = at;
      const total = ms ?? Math.min(900, 280 + Math.hypot(to.x - from.x, to.y - from.y) * 0.75);
      const t0 = Date.now();
      for (;;) {
        const p = Math.min(1, (Date.now() - t0) / total);
        const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
        at = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e };
        rec.cursor.push({ t: now(), ...at });
        await page.mouse.move(at.x, at.y);
        if (p >= 1) break;
        await sleep(14);
      }
    },
    async click(target, opts = {}) {
      await driver.moveTo(target, opts);
      await sleep(120);
      rec.clicks.push(now());
      await page.mouse.click(at.x, at.y, { clickCount: opts.count ?? 1 });
      await sleep(opts.after ?? 350);
    },
    async drag(from, to) {
      await driver.moveTo(from);
      await page.mouse.down();
      rec.clicks.push(now());
      await sleep(150);
      await driver.moveTo(to, { ms: 900 });
      await sleep(150);
      await page.mouse.up();
    },
    /** Types into a field that already has the focus (or clicks `target` first). */
    async type(target, text, { delay = 34, clear = false } = {}) {
      if (target) await driver.click(target, { after: 120 });
      if (clear) await page.keyboard.press("Control+A");
      await page.keyboard.type(text, { delay });
      await sleep(250);
    },
    /** A native <select>: its popup is drawn by the system, so it is not opened. */
    async select(target, option) {
      await driver.moveTo(target);
      rec.clicks.push(now());
      await sleep(200);
      await target.selectOption(option);
      await sleep(450);
    },
    async scroll(dy, ms = 900) {
      // by the clock, not by the number of steps: a busy computer must not slow it down
      const t0 = Date.now();
      for (let done = 0; done < 1; ) {
        const p = Math.min(1, (Date.now() - t0) / ms);
        await page.mouse.wheel(0, dy * (p - done));
        done = p;
        await sleep(14);
      }
      await sleep(200);
    },
  };
  return driver;
}
