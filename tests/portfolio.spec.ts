import { test, expect } from "@playwright/test";

const paths = [
  "/", "/projects", "/about", "/services", "/process", "/skills", "/automation", "/stack",
  "/tools", "/experience", "/ai-lab", "/playground", "/code", "/now",
  "/resume", "/contact", "/privacy", "/order", "/estimate", "/demo",
  "/login", "/register", "/forgot-password", "/profile",
  "/shop", "/shop/catalog", "/shop/about",
  "/shop/category/face-care", "/shop/product/face-cream-oblako",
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
  await expect(page.getByRole("link", { name: "Скачать Setup 5.5.4" })).toHaveAttribute("href", /Excel-Business-Installer_Windows\/releases\/download\/v5\.5\.4\/StoreFlow-Setup-5\.5\.4\.exe$/);
  await expect(page.getByRole("link", { name: "Скачать APK 1.2.0" })).toHaveAttribute("href", /RingShift_android\/raw\/main\/dist\/RingShift-debug\.apk$/);
  await expect(page.getByRole("link", { name: "Скачать APK 1.6.0" })).toHaveAttribute("href", /PromptForge-AI\/releases\/download\/v1\.6\.0\//);
  await expect(page.getByRole("link", { name: "Все проекты на GitHub" })).toHaveAttribute("href", "https://github.com/Artik-HP?tab=repositories");
  await expect(page.getByRole("link", { name: "Открыть @chat_artik_bot" })).toHaveAttribute("href", "https://t.me/chat_artik_bot");
  await page.getByRole("navigation", { name: "Основная навигация" }).getByRole("link", { name: "Навыки" }).click();
  const filters = page.locator(".skills-page");
  await filters.getByRole("button", { name: /^Windows и Android/ }).click();
  await expect(filters.getByRole("heading", { name: "Java, AndroidX и Android SDK" })).toBeVisible();
});