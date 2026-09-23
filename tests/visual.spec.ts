import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";
for (const width of [375, 768, 1440]) {
  for (const slug of ["cleaning", "furniture", "requests"]) {
    test(
      slug + " / " + width + "px: адаптивность и отсутствие ошибок",
      async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "error") errors.push(message.text());
        });
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/demos/" + slug);
        await expect(page.locator("h1")).toBeVisible();
        await expect(
          page.getByRole("link", { name: "← В портфолио" }),
        ).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        );
        expect(overflow).toBe(false);
        const missingImages = await page
          .locator("img")
          .evaluateAll((images) =>
            images.some(
              (img) =>
                img instanceof HTMLImageElement &&
                (!img.complete || img.naturalWidth === 0),
            ),
          );
        expect(missingImages).toBe(false);
        await page.screenshot({
          path: test.info().outputPath(slug + "-" + width + ".png"),
          fullPage: true,
        });
        if (width === 1440) {
          await mkdir(path.join(process.cwd(), "public/previews"), {
            recursive: true,
          });
          await page.screenshot({ path: "public/previews/" + slug + ".png" });
        }
        expect(errors).toEqual([]);
      },
    );
  }
}
