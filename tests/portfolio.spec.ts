import { test, expect } from "@playwright/test";

const paths = [
  "/", "/about", "/services", "/process", "/skills", "/automation", "/stack",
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
