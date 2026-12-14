import { test, expect } from "@playwright/test";
import { locales } from "../src/i18n/config";
import { ui } from "../src/content/i18n/ui";
import { productTextEn, productTextUk } from "../src/content/shop-catalog-i18n";
import { shopProducts } from "../src/content/shop";

// Version 2.0: the site in Russian (root), Ukrainian (/uk) and English (/en),
// the "Язык: UA · RU · ENG" switcher, and the pages merged into others.

test.describe("languages", () => {
  for (const [path, lang, h1] of [
    ["/", "ru", null],
    ["/uk", "uk", null],
    ["/en", "en", null],
    ["/en/programs", "en", "My programs"],
    ["/uk/programs", "uk", "Мої програми"],
    ["/programs", "ru", "Мои программы"],
  ] as const) {
    test(`${path} is served in ${lang}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      if (h1) await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    });
  }

  test("the header shows the owner's name in each language", async ({ page }) => {
    for (const [path, locale] of [["/", "ru"], ["/uk", "uk"], ["/en", "en"]] as const) {
      await page.goto(path);
      await expect(page.locator(".header .brand")).toContainText(ui[locale].owner.name);
    }
    await page.goto("/");
    await expect(page.locator(".header .brand")).toContainText("Артём Чайковский");
    await page.goto("/uk");
    await expect(page.locator(".header .brand")).toContainText("Артем Чайковський");
    await page.goto("/en");
    await expect(page.locator(".header .brand")).toContainText("Artem Chaikovskyi");
  });

  test("the switcher keeps the page and marks the current language", async ({ page }) => {
    await page.goto("/skills");
    const switcher = page.getByRole("group", { name: "Язык сайта" });
    await expect(switcher.getByRole("link")).toHaveText(["UA", "RU", "ENG"]);
    await expect(switcher.getByRole("link", { name: "Русский" })).toHaveAttribute("aria-current", "true");

    await switcher.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en\/skills$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    const en = page.getByRole("group", { name: "Site language" });
    await expect(en.getByRole("link", { name: "English" })).toHaveAttribute("aria-current", "true");
    await en.getByRole("link", { name: "Українська" }).click();
    await expect(page).toHaveURL(/\/uk\/skills$/);

    await page.getByRole("group", { name: "Мова сайту" }).getByRole("link", { name: "Русский" }).click();
    await expect(page).toHaveURL(/127\.0\.0\.1:3100\/skills$/);
  });

  test("links inside a language stay in it", async ({ page }) => {
    await page.goto("/en");
    const nav = page.getByRole("navigation", { name: ui.en.header.nav });
    await expect(nav.getByRole("link", { name: ui.en.header.programs })).toHaveAttribute("href", "/en/programs");
    await expect(nav.getByRole("link", { name: ui.en.header.skills })).toHaveAttribute("href", "/en/skills");
  });

  test("/ru/… redirects to the address without a prefix", async ({ request }) => {
    const response = await request.get("/ru/projects", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toMatch(/\/projects$/);
  });

  test("an unknown address is a 404 in every language", async ({ request }) => {
    for (const path of ["/does-not-exist", "/uk/does-not-exist", "/en/does-not-exist", "/de/projects"]) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });

  test("the pages carry their translations as alternates once SITE_URL is set — and no localhost before", async ({ page }) => {
    // SITE_URL is not configured for the test server: nothing may point search
    // engines at it (AGENTS.md).
    await page.goto("/en/projects");
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  });

  test("every Lumora product is translated into Ukrainian and English", () => {
    for (const p of shopProducts) {
      expect(productTextUk[p.slug], `uk: ${p.slug}`).toBeTruthy();
      expect(productTextEn[p.slug], `en: ${p.slug}`).toBeTruthy();
      expect(productTextUk[p.slug].highlights).toHaveLength(p.highlights.length);
      expect(productTextEn[p.slug].highlights).toHaveLength(p.highlights.length);
    }
  });

  test("the English shop has no Russian text outside the package pictures", async ({ page }) => {
    for (const path of ["/en/shop", "/en/shop/catalog", "/en/shop/product/face-cream-oblako"]) {
      await page.goto(path);
      const text = await page.locator("main").innerText();
      expect(text.match(/[А-Яа-яЁё]{3,}/g) ?? [], path).toEqual([]);
    }
  });

  for (const locale of locales) {
    test(`the 404 page is in ${locale}`, async ({ page }) => {
      await page.goto(locale === "ru" ? "/nope" : `/${locale}/nope`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(ui[locale].notFound.title);
    });
  }
});

test.describe("merged pages", () => {
  for (const [from, to] of [
    ["/stack", "/skills#stack"],
    ["/tools", "/skills#tools"],
    ["/experience", "/about#path"],
    ["/now", "/about#now"],
    ["/contact", "/order#contacts"],
    ["/estimate", "/order#estimate"],
    ["/en/contact", "/en/order#contacts"],
    ["/uk/tools", "/uk/skills#tools"],
  ] as const) {
    test(`${from} → ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(to);
    });
  }

  test("/order opens the tab the address names, and the tabs work from the keyboard", async ({ page }) => {
    await page.goto("/order#estimate");
    const tabs = page.getByRole("tablist");
    await expect(tabs.getByRole("tab", { name: /Оценка с ИИ/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#estimate")).toBeVisible();
    await expect(page.locator("#form")).toBeHidden();

    await tabs.getByRole("tab", { name: /Оценка с ИИ/ }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.getByRole("tab", { name: /Контакты/ })).toHaveAttribute("aria-selected", "true");
    await expect(tabs.getByRole("tab", { name: /Контакты/ })).toBeFocused();
    await expect(page).toHaveURL(/#contacts$/);
    await expect(page.locator("#contacts")).toBeVisible();

    await page.keyboard.press("Home");
    await expect(tabs.getByRole("tab", { name: /Заявка/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#form")).toBeVisible();
  });

  test("/order without a hash starts on the request form", async ({ page }) => {
    await page.goto("/order");
    await expect(page.getByRole("tab", { name: /Заявка/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#form")).toBeVisible();
  });
});
