// How each program is started for a recording. Every one runs on a fresh
// temporary profile with invented data: the owner's working databases, keys and
// .env files are never opened. The sources are expected next to this repository
// (PROGRAMS_DIR to point elsewhere).
import { _electron, chromium } from "@playwright/test";
import { mkdtemp } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const programs = path.resolve(process.env.PROGRAMS_DIR ?? path.join(root, ".."));
export const WINDOW = { width: 1440, height: 740 };

export const tempProfile = (name) => mkdtemp(path.join(tmpdir(), `demo-${name}-`));

/** The environment without anybody's keys, tokens or database addresses. */
export function cleanEnv(extra = {}) {
  const env = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (/KEY|TOKEN|SECRET|PASSWORD|DATABASE|OPENROUTER|OPENAI|ELECTRON_RUN_AS_NODE|^PULSE_|^PEREST_|^STOREFLOW_/i.test(k)) continue;
    env[k] = v;
  }
  return { ...env, ...extra };
}

export async function launchElectron({ dir, args = [], env = {}, size = WINDOW }) {
  const executablePath = createRequire(path.join(dir, "package.json"))("electron");
  const app = await _electron.launch({
    executablePath,
    args: ["--force-device-scale-factor=1", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", ...args],
    cwd: dir,
    env: cleanEnv(env),
    timeout: 45000,
  });
  const page = await app.firstWindow();
  await app.evaluate(({ BrowserWindow }, s) => {
    const w = BrowserWindow.getAllWindows()[0];
    w.unmaximize();
    w.setMinimumSize(400, 300);
    w.setContentSize(s.width, s.height);
    // the owner's own mouse must not get into the recording
    w.setIgnoreMouseEvents(true);
  }, size);
  await page.waitForTimeout(500);
  return { app, page };
}

export async function launchBrowser({ size = WINDOW, ...context } = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: size, locale: "ru-RU", ...context });
  return { browser, page: await ctx.newPage() };
}
