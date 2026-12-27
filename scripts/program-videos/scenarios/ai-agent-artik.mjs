import { spawn } from "node:child_process";
import { cp, writeFile } from "node:fs/promises";
import path from "node:path";
import { cleanEnv, launchBrowser, programs, tempProfile } from "../apps.mjs";
import { recordPage } from "../recorder.mjs";

// The example of the agent's own README. Commands that start with /excel are
// calculated by its code: no language model, no key, no cost.
const CSV = `Артикул,Магазин,Остаток,Продажи,Резерв,Норма,Цена,Категория,Годен до
0001,Т1,12,0,2,8,120,Уход,2027-01-31
0001,Т2,1,6,0,5,120,Уход,2027-01-31
0001,Т3,4,2,0,6,120,Уход,2027-01-31
0002,Т1,9,3,2,8,90,Гигиена,2027-02-15
0002,Т2,0,4,0,5,90,Гигиена,2027-02-15
0002,Т3,1,5,0,6,90,Гигиена,2027-02-15
0003,Т1,5,0,2,8,50,Уход,2027-01-10
0003,Т2,3,3,0,5,50,Уход,2027-01-10
0003,Т3,2,1,0,6,50,Уход,2027-01-10
`;

export async function run(recording, attach) {
  const dir = await tempProfile("agent");
  const file = path.join(dir, "demo-ostatki.csv");
  await writeFile(file, CSV);
  // it serves its page from ./public of the folder it was started in
  await cp(path.join(programs, "AI_Agent_Artik/public"), path.join(dir, "public"), { recursive: true });
  const port = 10871;
  // started from the temporary folder, so the program's own .env is not read
  const server = spawn(process.execPath, [path.join(programs, "AI_Agent_Artik/index.js")], {
    cwd: dir,
    env: cleanEnv({ DATA_DIR: dir, PORT: String(port) }),
    stdio: ["pipe", "pipe", "pipe"],
  });
  let output = "";
  server.stdout.on("data", (b) => (output += b));
  server.stderr.on("data", (b) => (output += b));
  process.on("exit", () => server.kill());
  const url = `http://localhost:${port}`;
  for (let i = 0; ; i++) {
    if ((await fetch(`${url}/health`).catch(() => null))?.ok) break;
    if (i > 80) throw new Error("no server: " + output.slice(-600));
    await new Promise((r) => setTimeout(r, 200));
  }

  const { browser, page } = await launchBrowser();
  attach(page);
  await page.goto(url, { waitUntil: "networkidle" });
  const log = page.locator("#chatLog");
  const input = page.locator("#messageInput");
  const ask = async (text, delay) => {
    const before = await log.locator(".bubble").count();
    await d.type(input, text, { delay });
    await page.keyboard.press("Enter");
    await page.waitForFunction((n) => document.querySelectorAll("#chatLog .bubble").length >= n + 2, before);
    await page.waitForFunction(() => /Готов|Ответ получен/.test(document.querySelector("#requestStatus")?.textContent ?? ""), null, { timeout: 8000 }).catch(() => {});
  };
  const d = await recordPage(page, recording);
  await d.start();
  recording.step("start");
  await d.pause(2300);
  recording.step("upload");
  await d.moveTo(page.locator("#heroUploadButton"));
  recording.rec.clicks.push(Date.now() / 1000);
  await page.locator("#fileInput").setInputFiles(file);
  await d.pause(1500);
  await log.scrollIntoViewIfNeeded();
  await d.moveTo(page.locator("#composer"));
  await d.pause(1300);
  recording.step("preview");
  await ask("/excel просмотр rows=5", 45);
  await d.pause(3200);
  await page.screenshot({ path: `${recording.dir}/preview.png` });
  recording.step("transfer");
  await ask("/excel перенос дефицита from=Т1 to=Т2 target=5 reserve=2 details=yes", 34);
  await d.pause(4200);
  await page.screenshot({ path: `${recording.dir}/transfer.png` });
  recording.step("catalog");
  await d.moveTo({ x: 720, y: 300 });
  await page.locator("#excelCatalog").evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "start" }));
  await d.pause(1500);
  await d.type(page.locator("#excelSearch"), "перенос", { delay: 110 });
  await d.pause(1200);
  await d.scroll(260, 700);
  await d.pause(2400);
  await d.stop();
  await browser.close();
  server.kill();
}
