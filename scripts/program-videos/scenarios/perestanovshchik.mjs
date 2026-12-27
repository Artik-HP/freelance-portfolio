import ExcelJS from "../exceljs.mjs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { launchElectron, programs, tempProfile } from "../apps.mjs";
import { recordPage } from "../recorder.mjs";

const GOODS = ["Крем для рук 75 мл", "Шампунь 250 мл", "Гель для душа", "Мыло ручной работы", "Бальзам для губ", "Лосьон для тела", "Маска для волос", "Скраб кофейный", "Масло ши 100 мл", "Тоник для лица", "Пена для ванны", "Соль морская"];
async function stock(file, name, column) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Остатки");
  ws.addRow(["Артикул", "Товар", "Цена", "Остаток", "Сумма"]).font = { bold: true };
  GOODS.forEach((g, i) => ws.addRow([`TS-${101 + i}`, g, 90 + ((i * 37) % 160), column[i], { formula: `C${i + 2}*D${i + 2}` }]));
  ws.columns.forEach((c, i) => (c.width = [13, 28, 11, 12, 13][i]));
  await wb.xlsx.writeFile(file);
}

export async function run(recording, attach) {
  const dir = await tempProfile("perest");
  await mkdir(path.join(dir, "profile"));
  const t1 = path.join(dir, "Магазин Т1.xlsx");
  const t9 = path.join(dir, "Магазин Т9.xlsx");
  await stock(t1, "Т1", [24, 18, 30, 12, 40, 16, 22, 9, 14, 27, 19, 33]);
  await stock(t9, "Т9", [2, 0, 5, 1, 3, 0, 4, 2, 1, 0, 6, 3]);
  const { app, page } = await launchElectron({
    // PEREST_DIR: a copy of the sources with a fresh `electron-vite build`
    dir: process.env.PEREST_DIR ?? path.join(programs, "perestanovshchik"),
    args: ["out/main/index.js"],
    env: { PEREST_USERDATA: path.join(dir, "profile"), PEREST_OPEN: t9 },
  });
  attach(page);
  const cell = (r, c) => page.evaluate(([r, c]) => window.__perest.read(r, c, r, c).then((v) => v[0]?.[0]), [r, c]);
  const until = async (fn) => {
    for (let i = 0; i < 200; i++) {
      if (await fn().catch(() => false)) return;
      await page.waitForTimeout(80);
    }
    throw new Error("timeout");
  };
  await until(async () => (await cell(0, 0)) === "Артикул");
  await app.evaluate(({ dialog }, f) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [f] });
  }, t1);
  await page.getByRole("button", { name: "Открыть", exact: true }).click();
  await until(async () => (await cell(1, 3)) === "24");
  await page.keyboard.press("Escape");

  const command = page.getByTestId("command-input");
  const d = await recordPage(page, recording);
  await d.start();
  recording.step("open");
  await d.pause(2600);
  recording.step("columns");
  await d.type(command, "столбец Остаток после Товар", { delay: 45 });
  await page.keyboard.press("Enter");
  await until(async () => (await cell(0, 2)) === "Остаток");
  await d.pause(2600);
  await d.click(page.getByRole("button", { name: "↶ Отменить" }));
  await until(async () => (await cell(0, 2)) === "Цена");
  await d.pause(1300);
  recording.step("compare");
  await d.type(command, "Сравни магазины Т1 и Т9", { delay: 45, clear: true });
  await page.keyboard.press("Enter");
  const finish = page.getByRole("button", { name: "Завершить сверку" });
  await finish.waitFor();
  await d.moveTo(finish);
  await d.pause(900);
  await page.getByTestId("review").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "smooth" }));
  await d.pause(3600);
  await page.screenshot({ path: path.join(recording.dir, "compare.png") });
  await d.click(finish);
  await d.moveTo({ x: 900, y: 420 });
  await d.pause(900);
  recording.step("move");
  await d.type(command, "Перекинь по 5 штук каждого товара с Т1 в Т9", { delay: 42, clear: true });
  await page.keyboard.press("Enter");
  await until(async () => (await cell(1, 3)) === "19");
  await d.moveTo({ x: 860, y: 640 });
  await d.pause(2300);
  await d.click(page.getByText("Магазин Т9.xlsx").first());
  await d.pause(2600);
  recording.step("undo");
  await d.click(page.getByRole("button", { name: "↶ Отменить" }));
  await d.pause(2600);
  await d.stop();
  await app.evaluate(({ app }) => app.exit(0)).catch(() => {});
}
