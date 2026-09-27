// Renders the page backgrounds (art.js) in headless Chromium and saves them to
// public/backgrounds as <page>.webp (wide screens) and <page>-tall.webp (phones).
//
//   npm run backgrounds            — all pages
//   npm run backgrounds -- about   — only the listed pages
//
// Uses the Chromium that Playwright installs; CHROMIUM_PATH overrides it.
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "../../public/backgrounds");
const sizes = [
  ["", 1920, 1200],
  ["-tall", 1080, 1920],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const page = await browser.newPage();
  await page.addScriptTag({ path: path.join(here, "art.js") });
  const all = await page.evaluate(() => window.artIds);
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((id) => !all.includes(id));
  if (unknown.length) throw new Error(`Unknown page id: ${unknown.join(", ")}. Known: ${all.join(", ")}`);
  await mkdir(out, { recursive: true });
  for (const id of wanted.length ? wanted : all) {
    for (const [suffix, w, h] of sizes) {
      const url = await page.evaluate(([id, w, h]) => window.renderArt(id, w, h), [id, w, h]);
      const file = path.join(out, `${id}${suffix}.webp`);
      const bytes = Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
      await writeFile(file, bytes);
      console.log(`${path.relative(process.cwd(), file)}  ${w}×${h}  ${Math.round(bytes.length / 1024)} KB`);
    }
  }
} finally {
  await browser.close();
}
