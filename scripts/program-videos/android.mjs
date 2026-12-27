// Android programs: the installed APK in an emulator, driven through adb.
// ADB and ANDROID_SERIAL say where; use a throwaway emulator, never a phone
// with somebody's data on it.
import { execFile, spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { openStage } from "./browser-stage.mjs";
import { sleep } from "./recorder.mjs";

const run = promisify(execFile);
const ADB = process.env.ADB ?? "adb";
const serial = process.env.ANDROID_SERIAL ?? "emulator-5580";
if (!serial.startsWith("emulator-")) throw new Error("Record on an emulator only");
const now = () => Date.now() / 1000;

export const adb = async (...args) => (await run(ADB, ["-s", serial, ...args], { encoding: "buffer", maxBuffer: 1 << 26 })).stdout;
/** One shell command line; quote for the device's shell with q(). */
export const shell = async (line) => (await adb("shell", line)).toString("utf8");
export const q = (s) => `'${String(s).replaceAll("'", "'\\''")}'`;

const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
export async function nodes() {
  const xml = (await adb("exec-out", "uiautomator dump /sdcard/u.xml >/dev/null 2>&1; cat /sdcard/u.xml")).toString("utf8");
  return [...xml.matchAll(/<node [^>]*>/g)].map(([tag]) => {
    const get = (name) => decode(tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1] ?? "");
    const [x1, y1, x2, y2] = get("bounds").match(/\d+/g).map(Number);
    return { text: get("text") || get("content-desc"), id: get("resource-id"), cls: get("class"), checked: get("checked") === "true", x1, y1, x2, y2, x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  });
}
export const listing = async () => (await nodes()).filter((n) => n.text).map((n) => `${n.text.slice(0, 70)} [${n.x1},${n.y1},${n.x2},${n.y2}]`).join(" | ");
export const picture = async (file) => {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, await adb("exec-out", "screencap", "-p"));
};

export async function find(text, { timeout = 9000, last = false, nth = 0 } = {}) {
  const match = (n) => (text instanceof RegExp ? text.test(n.text) : n.text === text) && n.y2 > n.y1;
  const until = Date.now() + timeout;
  let seen = [];
  while (Date.now() < until) {
    seen = await nodes().catch(() => []);
    const hits = seen.filter(match);
    if (hits.length) return last ? hits.at(-1) : (hits[nth] ?? hits[0]);
    await sleep(150);
  }
  throw new Error(`Not on screen: ${text}. Visible: ${seen.map((n) => n.text).filter(Boolean).join(" / ").slice(0, 700)}`);
}

export async function recordAndroid(recording) {
  const { rec, dir } = recording;
  let recorder;
  rec.taps = [];
  const driver = {
    pause: sleep,
    async start() {
      await shell("rm -f /sdcard/rec.mp4");
      recorder = spawn(ADB, ["-s", serial, "shell", "screenrecord --bit-rate 12000000 --time-limit 170 /sdcard/rec.mp4"], { stdio: "ignore" });
      // the file appears when the encoder starts; its clock starts then too
      while (!/rec\.mp4/.test(await shell("ls /sdcard/ 2>/dev/null"))) await sleep(30);
      rec.start = now();
      await sleep(600);
    },
    async stop() {
      rec.end = now();
      await sleep(700);
      await shell("pkill -INT screenrecord");
      await new Promise((r) => (recorder.exitCode === null ? recorder.on("exit", r) : r()));
      await sleep(500);
      await adb("pull", "/sdcard/rec.mp4", path.join(dir, "screen.mp4"));
      const stage = await openStage(path.dirname(dir));
      await stage.page.exposeFunction("saveFrame", async (n, t, b64) => {
        const file = `${String(n).padStart(5, "0")}.jpg`;
        rec.frames.push({ t: rec.start + t, file });
        await writeFile(path.join(dir, file), Buffer.from(b64, "base64"));
      });
      const { width, height } = await stage.page.evaluate((u) => window.stage.split(u), `/rec/${rec.slug}/screen.mp4`);
      await stage.close();
      Object.assign(rec, { width, height });
      await recording.save();
    },
    async tapAt(x, y, after = 500) {
      const t = now();
      rec.clicks.push(t);
      rec.taps.push({ t, x, y });
      await shell(`input tap ${Math.round(x)} ${Math.round(y)}`);
      await sleep(after);
    },
    /** Finding an element takes a second or two on an emulator: that wait is cut out. */
    async tap(text, { after = 500, ...options } = {}) {
      const node = await recording.cut(() => find(text, options));
      await sleep(350);
      await driver.tapAt(node.x, node.y, after);
      return node;
    },
    /** Scrolls until the text is clear of the bars at the top and the bottom. */
    async reach(text, { max = 9, x, step = 650 } = {}) {
      const hit = (n) => (text instanceof RegExp ? text.test(n.text) : n.text === text) && n.y1 > 130 && n.y2 > n.y1 && (n.y2 < 1240 || n.y2 - n.y1 > 600);
      for (let i = 0; i <= max; i++) {
        const node = await recording.cut(async () => (await nodes()).find(hit));
        if (node) return node;
        await driver.swipe(step, 650, x);
      }
      throw new Error(`Did not scroll to ${text}`);
    },
    async swipe(dy, ms = 500, x = 360, from = dy > 0 ? 1050 : 500) {
      await shell(`input swipe ${x} ${from} ${x} ${Math.round(from - dy)} ${ms}`);
      await sleep(350);
    },
  };
  return driver;
}
