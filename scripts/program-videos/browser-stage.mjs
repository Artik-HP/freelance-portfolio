// Serves stage.html, the recordings and mediabunny, and opens the stage in an
// installed Chrome (Playwright's own Chromium hangs on decoding H.264).
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { root } from "./apps.mjs";

const here = path.join(root, "scripts/program-videos");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg", ".mp4": "video/mp4" };

export async function openStage(recordings) {
  const roots = { "/rec/": recordings, "/vendor/mediabunny/": path.join(root, "node_modules/mediabunny/dist/bundles"), "/": here };
  const server = createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const prefix = Object.keys(roots).find((p) => pathname.startsWith(p));
    const file = path.join(roots[prefix], pathname.slice(prefix.length));
    if (!file.startsWith(roots[prefix])) return res.writeHead(403).end();
    try {
      const body = await readFile(file);
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch({ channel: process.env.DEMO_VIDEO_CHANNEL || "chrome" });
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.error("stage:", e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/stage.html`);
  await page.waitForFunction(() => window.stageReady === true);
  return { page, close: async () => { await browser.close(); server.close(); } };
}
