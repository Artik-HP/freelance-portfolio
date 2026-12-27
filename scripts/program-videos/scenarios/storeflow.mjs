import path from "node:path";
import { launchElectron, programs, tempProfile } from "../apps.mjs";
import { recordPage } from "../recorder.mjs";

export async function run(recording, attach) {
  const { app, page } = await launchElectron({
    dir: path.join(programs, "bisness-excel-desktop/Excel-Business-Installer_Windows"),
    args: ["."],
    env: { STOREFLOW_TEST_DATA: await tempProfile("storeflow") },
  });
  attach(page);
  const main = page.getByRole("main");
  const nav = (name) => page.locator("nav").getByRole("button", { name, exact: true });
  await page.getByRole("heading", { name: "Главная", exact: true }).waitFor();
  await page.evaluate(() => window.storeflow.call("demo", { enabled: true }));
  await page.reload();
  await page.getByRole("heading", { name: "Главная", exact: true }).waitFor();
  await page.getByRole("button", { name: "Понятно", exact: true }).click();
  await page.getByRole("button", { name: "Не сейчас", exact: true }).click();
  await page.waitForTimeout(800);

  const d = await recordPage(page, recording);
  await d.start();
  recording.step("home");
  await d.pause(1500);
  await d.moveTo({ x: 830, y: 480 });
  await d.scroll(1100, 2600);
  await d.pause(1800);
  recording.step("goods");
  await d.click(nav("Товары"));
  await d.pause(900);
  await d.type(main.getByPlaceholder("Поиск по названию, SKU, штрихкоду"), "DEMO-01", { delay: 70 });
  await d.pause(1800);
  await recording.cut(() => main.getByPlaceholder("Поиск по названию, SKU, штрихкоду").fill(""));
  recording.step("sale");
  await d.click(nav("Продажи"));
  await d.click(main.getByRole("button", { name: "Новая продажа", exact: true }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(recording.dir, "sale.png") });
  const sale = page.getByRole("dialog", { name: "Новая продажа" });
  await d.select(sale.getByLabel("Магазин", { exact: true }), { index: 1 });
  await d.select(sale.getByLabel("Товары", { exact: true }), { index: 3 });
  await d.moveTo({ x: 1220, y: 400 }); // off the form: its hover hint would cover the next field
  await d.pause(500);
  const quantity = sale.getByLabel("Количество", { exact: true });
  await quantity.scrollIntoViewIfNeeded();
  await d.click(quantity, { after: 150 });
  await quantity.fill("");
  await d.page.keyboard.type("2", { delay: 80 });
  await d.pause(900);
  await d.click(sale.getByRole("button", { name: "Провести", exact: true }));
  await d.click(page.getByRole("dialog", { name: "Подтверждение" }).getByRole("button", { name: "Подтверждение" }));
  await sale.waitFor({ state: "hidden" });
  await d.moveTo({ x: 1100, y: 600 });
  await d.pause(1800);
  recording.step("stock");
  await d.click(nav("Склады и остатки"));
  await d.pause(2600);
  await page.screenshot({ path: path.join(recording.dir, "stock.png") });
  recording.step("analytics");
  await d.click(nav("Аналитика"));
  await d.pause(1200);
  await d.click(main.getByRole("tab", { name: "ABC / XYZ" }));
  await d.pause(3000);
  await d.click(main.getByRole("tab", { name: "Склад и оборачиваемость" }));
  await d.pause(2600);
  await page.screenshot({ path: path.join(recording.dir, "turnover.png") });
  await d.stop();
  await app.evaluate(({ app }) => app.exit(0)).catch(() => {});
}
