import { test, expect } from "@playwright/test";

// Russian pages at the root, plus the Ukrainian and English versions of the
// pages whose texts are longest (the longer words are what overflows first).
const paths = [
  "/", "/projects", "/programs", "/about", "/services", "/process", "/skills", "/automation",
  "/ai-lab", "/playground", "/code",
  "/resume", "/privacy", "/order", "/demo",
  "/login", "/register", "/forgot-password", "/profile",
  "/shop", "/shop/catalog", "/shop/about",
  "/shop/category/face-care", "/shop/product/face-cream-oblako",
  "/uk", "/uk/about", "/uk/skills", "/uk/order", "/uk/programs", "/uk/shop/catalog",
  "/en", "/en/about", "/en/skills", "/en/order", "/en/programs", "/en/shop/product/face-cream-oblako",
  "/does-not-exist",
];

for (const width of [375, 768, 1024, 1440]) {
  for (const path of paths) {
    test(`${path} @ ${width}px no overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      const detail = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow, `${path} @ ${width}: ${JSON.stringify(detail)}`).toBe(false);
      if (path !== "/does-not-exist") {
        expect(errors).toEqual([]);
      }
    });
  }
}

test("the project catalog connects installable apps, Telegram and the skills profile", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Проекты и загрузки" }).first().click();
  await expect(page.getByRole("heading", { name: "Проекты и загрузки" })).toBeVisible();
  // Versions come from the latest GitHub release, so only the shape is fixed here.
  const storeflow = page.locator("#storeflow");
  await expect(storeflow.getByRole("link", { name: /^Скачать Setup \d/ })).toHaveAttribute("href", /^https:\/\/github\.com\/Artik-HP\/Excel-Business-Installer_Windows\/releases\/download\/[^/]+\/StoreFlow-Setup-[\d.]+\.exe$/);
  await expect(page.locator("#ringshift").getByRole("link", { name: /^Скачать APK \d/ })).toHaveAttribute("href", /RingShift_android\/releases\/download\/[^/]+\/[^/]+\.apk$/);
  const promptforge = page.locator("#promptforge");
  await expect(promptforge.getByRole("link", { name: /^Скачать APK \d/ })).toHaveAttribute("href", /PromptForge-AI\/releases\/download\//);
  await expect(promptforge.getByRole("link", { name: /^Скачать MSI \d/ })).toHaveAttribute("href", /\.msi$/);
  await expect(promptforge.getByRole("link", { name: /^Все версии/ })).toHaveAttribute("href", "/programs/PromptForge-AI#versions");
  await expect(page.locator("#perestanovshchik").getByText(/^Что нового в \d/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Все проекты на GitHub" })).toHaveAttribute("href", "https://github.com/Artik-HP?tab=repositories");
  await expect(page.getByRole("link", { name: "Открыть @iskra_artik_bot" })).toHaveAttribute("href", "https://t.me/iskra_artik_bot");
  await page.getByRole("navigation", { name: "Основная навигация" }).getByRole("link", { name: "Навыки" }).click();
  const filters = page.locator(".skills-page");
  await filters.getByRole("button", { name: /^Windows и Android/ }).click();
  await expect(filters.getByRole("heading", { name: "Java, AndroidX и Android SDK" })).toBeVisible();
});