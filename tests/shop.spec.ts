import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { test, expect, type Page } from "@playwright/test";
import { shopCategories, shopProducts } from "../src/content/shop";
import { getCategoryImage, getProductImages, getShopHeroImage } from "../src/content/shop-locale";

// The demo shop: pictures, catalogue, gallery. Layout and console errors on
// every route are covered by portfolio.spec.ts; this file checks what the shop
// *does* — and that it keeps doing it at the screen sizes the owner and their
// visitors actually have (1536 and 1280 CSS px are what a 125 %/150 %-scaled
// laptop reports; see docs/progress.md).

const shopRoutes = [
  "/shop",
  "/shop/catalog",
  "/shop/about",
  "/shop/category/face-care",
  "/shop/category/gifts",
  "/shop/product/face-serum-siyanie",
  "/shop/product/set-spa-vecher",
];

// Lazy pictures only load when they are about to be seen, so walk down the page.
async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(40);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

async function brokenImages(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLImageElement>("main img")]
      // a picture that is intentionally not loaded yet (the hover shot) is not mounted at all
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );
}

// Add a product to shop.ts and forget `npm run shop-art`, and the page would
// ship a broken picture. This catches it without opening a browser.
test("every picture the catalogue points at exists on disk", () => {
  const pictures = [
    getShopHeroImage("ru"),
    ...shopCategories.map((c) => getCategoryImage(c, "ru")),
    ...shopProducts.flatMap((p) => getProductImages(p, "ru")),
  ];
  expect(pictures).toHaveLength(1 + shopCategories.length + shopProducts.length * 3);
  for (const picture of pictures) {
    const file = path.join(process.cwd(), "public", picture.src);
    expect(existsSync(file), `${picture.src} is missing — run npm run shop-art`).toBe(true);
    expect(statSync(file).size, `${picture.src} looks empty`).toBeGreaterThan(5_000);
  }
});

for (const path of shopRoutes) {
  test(`${path}: every picture loads`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    expect(await brokenImages(page)).toEqual([]);
  });
}

for (const width of [375, 768, 1024, 1280, 1536]) {
  for (const path of shopRoutes) {
    test(`${path} @ ${width}px has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const detail = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(detail.scrollWidth, JSON.stringify(detail)).toBeLessThanOrEqual(detail.clientWidth);
    });
  }
}

test("/shop shows the hero picture, six category tiles and the best sellers", async ({ page }) => {
  await page.goto("/shop");
  await expect(page.getByRole("heading", { level: 1, name: "Lumora" })).toBeVisible();
  await expect(page.locator(".shop-hero-art img")).toBeVisible();
  const tiles = page.locator(".shop-category-tile");
  await expect(tiles).toHaveCount(6);
  await expect(tiles.first()).toHaveAttribute("href", "/shop/category/face-care");
  // five best sellers, four novelties
  await expect(page.locator(".shop-section").nth(1).locator(".shop-card")).toHaveCount(5);
  await expect(page.locator(".shop-section").nth(2).locator(".shop-card")).toHaveCount(4);
  // there is still no cart or checkout, and the page says so
  await expect(page.getByText("не принимает заказы")).toBeVisible();
});

test("the shop navigation marks the current section", async ({ page }) => {
  await page.goto("/shop/category/hair");
  const nav = page.getByRole("navigation", { name: "Навигация магазина" });
  await expect(nav.getByRole("link", { name: "Волосы" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Лицо" })).not.toHaveAttribute("aria-current", "page");
  await page.goto("/shop/product/face-serum-siyanie");
  await expect(nav.getByRole("link", { name: "Лицо" })).toHaveAttribute("aria-current", "page");
});

test.describe("catalogue", () => {
  test("search narrows the list and says how many were found", async ({ page }) => {
    await page.goto("/shop/catalog");
    const cards = page.locator(".shop-grid .shop-card");
    await expect(cards).toHaveCount(30);
    await expect(page.locator(".shop-results")).toContainText("Всего товаров: 30");

    // the word appears in exactly one product; «помада» would also find the lip set that contains one
    await page.getByRole("searchbox", { name: "Поиск по каталогу" }).fill("терракот");
    await expect(cards).toHaveCount(1);
    await expect(page.locator(".shop-results")).toContainText("Найдено: 1 из 30");
    await expect(cards.first()).toContainText("Бархатные губы");

    // «ё» and «е» are the same letter in a search box
    await page.getByRole("searchbox", { name: "Поиск по каталогу" }).fill("шелк");
    await expect(cards.first()).toContainText("Шёлк");
  });

  test("category and badge filters combine, and reset restores everything", async ({ page }) => {
    await page.goto("/shop/catalog");
    const cards = page.locator(".shop-grid .shop-card");
    await page.getByRole("group", { name: "Фильтр по категории" }).getByRole("button", { name: "Волосы", exact: true }).click();
    await expect(cards).toHaveCount(5);
    await page.getByRole("button", { name: "Бестселлеры" }).click();
    await expect(cards).toHaveCount(1); // only the shampoo is both
    await expect(page.getByRole("button", { name: "Бестселлеры" })).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Сбросить" }).click();
    await expect(cards).toHaveCount(30);
  });

  test("an empty result explains itself and offers a way back", async ({ page }) => {
    await page.goto("/shop/catalog");
    await page.getByRole("searchbox", { name: "Поиск по каталогу" }).fill("зябликъ");
    await expect(page.locator(".shop-grid .shop-card")).toHaveCount(0);
    await expect(page.getByText("Ничего не найдено")).toBeVisible();
    await page.locator(".shop-empty").getByRole("button", { name: "Сбросить фильтры" }).click();
    await expect(page.locator(".shop-grid .shop-card")).toHaveCount(30);
  });

  test("sorting by price puts the cheapest first and the dearest last", async ({ page }) => {
    await page.goto("/shop/catalog");
    await page.getByRole("combobox", { name: "Сортировка товаров" }).selectOption("price-asc");
    const prices = await page.locator(".shop-grid .shop-card-price").allTextContents();
    const numbers = prices.map((p) => Number(p.replace(/\D/g, "")));
    expect(numbers).toHaveLength(30);
    expect([...numbers].sort((a, b) => a - b)).toEqual(numbers);
    expect(numbers[0]).toBe(190); // hand lotion
    expect(numbers[29]).toBe(990); // «Полночный янтарь»
  });
});

test("a card loads its second picture only when it is pointed at", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/shop/catalog");
  const card = page.locator(".shop-grid .shop-card").first();
  await expect(card.locator(".shop-card-img-alt")).toHaveCount(0);
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  const alt = card.locator(".shop-card-img-alt");
  await expect(alt).toHaveCount(1);
  await expect(alt).toHaveClass(/is-ready/);
  await expect(alt).toHaveCSS("opacity", "1");
});

test("reduced motion: a card does not lift or zoom on hover", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/shop/catalog");
  const card = page.locator(".shop-grid .shop-card").first();
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(card).toHaveCSS("transform", "none");
  await expect(card.locator(".shop-card-img").first()).toHaveCSS("transform", "none");
});

test("keyboard: a product card shows a focus ring", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/shop/catalog");
  let focused = false;
  for (let i = 0; i < 40 && !focused; i++) {
    await page.keyboard.press("Tab");
    focused = await page.evaluate(() => document.activeElement?.classList.contains("shop-card") ?? false);
  }
  expect(focused, "Tab never reached a product card").toBe(true);
  const outline = await page.evaluate(() => {
    const cs = getComputedStyle(document.activeElement!);
    return { style: cs.outlineStyle, width: parseFloat(cs.outlineWidth) };
  });
  expect(outline.style).not.toBe("none");
  expect(outline.width).toBeGreaterThan(0);
});

test.describe("product page", () => {
  test("shows price, highlights, usage and related products", async ({ page }) => {
    await page.goto("/shop/product/face-serum-siyanie");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Сияние");
    await expect(page.locator(".shop-product-price")).toHaveText("650 ₴");
    await expect(page.locator(".shop-product-highlights li")).toHaveCount(3);
    await expect(page.getByText("Как применять")).toBeVisible();
    // four related products, never the product itself
    const related = page.locator(".shop-related .shop-card");
    await expect(related).toHaveCount(4);
    const hrefs = await related.evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs).not.toContain("/shop/product/face-serum-siyanie");
    expect(new Set(hrefs).size).toBe(4);
  });

  test("the gallery switches between three pictures", async ({ page }) => {
    await page.goto("/shop/product/face-cream-oblako");
    const thumbs = page.getByRole("group", { name: "Другие ракурсы товара" }).getByRole("button");
    await expect(thumbs).toHaveCount(3);
    await expect(thumbs.nth(0)).toHaveAttribute("aria-pressed", "true");
    const pictures = page.locator(".shop-gallery-img");
    await expect(pictures).toHaveCount(3);
    await expect(pictures.nth(0)).toHaveClass(/is-active/);

    await thumbs.nth(2).click();
    await expect(thumbs.nth(2)).toHaveAttribute("aria-pressed", "true");
    await expect(thumbs.nth(0)).toHaveAttribute("aria-pressed", "false");
    await expect(pictures.nth(2)).toHaveClass(/is-active/);
    await expect(pictures.nth(0)).not.toHaveClass(/is-active/);
    // the inactive pictures are hidden from screen readers
    await expect(pictures.nth(0)).toHaveAttribute("aria-hidden", "true");
  });

  test("an unknown product is a real 404", async ({ page }) => {
    const response = await page.goto("/shop/product/no-such-thing");
    expect(response?.status()).toBe(404);
  });
});
