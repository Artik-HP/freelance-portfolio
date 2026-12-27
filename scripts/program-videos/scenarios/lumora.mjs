import { launchBrowser } from "../apps.mjs";
import { recordPage } from "../recorder.mjs";
import { site } from "../site.mjs";

export async function run(recording, attach) {
  const { browser, page } = await launchBrowser();
  attach(page);
  await page.goto(`${site}/shop`, { waitUntil: "networkidle" });
  const main = page.locator("main");
  const d = await recordPage(page, recording);
  await d.start();
  recording.step("home");
  await d.pause(2600);
  await d.scroll(900, 3000);
  await d.pause(2200);
  recording.step("catalog");
  await d.click(main.locator('a[href="/shop/category/face-care"]').first());
  await page.waitForURL("**/face-care");
  await d.pause(2600);
  await recording.cut(() => page.goto(`${site}/shop/catalog`, { waitUntil: "networkidle" }));
  await d.pause(900);
  recording.step("filters");
  const search = main.locator("input[type=search], input[type=text]").first();
  if (await search.count()) await d.type(search, "крем", { delay: 110 });
  await d.pause(700);
  await d.scroll(430, 1100);
  await d.pause(2600);
  await page.screenshot({ path: `${recording.dir}/catalog.png` });
  recording.step("product");
  await d.click(main.locator('a[href^="/shop/product/"]').first());
  await page.waitForURL("**/shop/product/**");
  await d.pause(2400);
  for (const i of [1, 2]) {
    const thumb = main.locator("button:has(img)").nth(i);
    if (await thumb.count()) await d.click(thumb, { after: 1600 });
  }
  await d.scroll(620, 1600);
  await d.pause(2400);
  await d.stop();
  await browser.close();
}
