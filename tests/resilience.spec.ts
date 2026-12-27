import { test, expect, type Page } from "@playwright/test";

// Guards against two ways a page could look "broken" without any error:
//   1. the header nav moving or squeezing its links until words break apart —
//      because page-specific fonts leaked into it, or because a browser
//      translator made a label longer;
//   2. the decode effect leaving scrambled glyphs where a reader (or a
//      translator) can see them.

// The 2.0 menu after a browser translator has made every label longer (the
// v1 incident: "AI Lab" became a 37-character label). The site has its own
// languages now, but a translator can still be pointed at any of them.
const TRANSLATED_LABELS = [
  "Мои собственные программы",
  "Проекты и загрузки",
  "Обо мне лично",
  "Навыки и инструменты",
  "Резюме кандидата",
  "Заказать проект прямо сейчас ↗",
];

// The header must keep its own fonts on pages with wide display faces too.
// (/tools and /stack were merged into /skills in 2.0.0.)
const NAV_PATHS = ["/", "/skills", "/playground", "/about", "/programs"];

async function openAndSettle(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  // "Войти" / the account menu only appears once the client-side session check
  // has answered; wait for it so the nav is complete.
  await page
    .locator(".nav-login, .account-menu")
    .first()
    .waitFor({ timeout: 5000 })
    .catch(() => {});
  // Its handwritten font is only requested once the word is on the page.
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.evaluate(() => document.fonts.ready);
}

async function inspectNav(page: Page, labels: string[] | null) {
  return page.evaluate((labels) => {
    const nav = document.querySelector(".header nav") as HTMLElement;
    const items = [...nav.children] as HTMLElement[];
    const textNodes = (el: Element) => {
      const out: Text[] = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if ((walker.currentNode as Text).data.trim()) out.push(walker.currentNode as Text);
      }
      return out;
    };
    if (labels) {
      items.forEach((item, i) => {
        const node = textNodes(item).pop();
        if (node && labels[i]) node.data = labels[i];
      });
    }
    // How many lines of text a link renders on (the icon inside a pill is not text).
    const lineCount = (el: Element) => {
      const tops = new Set<number>();
      for (const node of textNodes(el)) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          if (rect.width > 0.5 && rect.height > 0.5) tops.add(Math.round(rect.top));
        }
      }
      return tops.size;
    };
    const centers = items
      .map((item) => {
        const r = item.getBoundingClientRect();
        return r.top + r.height / 2;
      })
      .sort((a, b) => a - b);
    let rows = 1;
    for (let i = 1; i < centers.length; i++) if (centers[i] - centers[i - 1] > 8) rows++;
    return {
      broken: items.filter((item) => lineCount(item) > 1).map((item) => item.textContent?.trim()),
      rows,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  }, labels);
}

for (const width of [1280, 1440, 1536]) {
  for (const path of NAV_PATHS) {
    for (const [mode, labels] of [
      ["real", null],
      ["translated", TRANSLATED_LABELS],
    ] as const) {
      test(`nav links never break apart: ${path} @ ${width}px, ${mode} labels`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await openAndSettle(page, path);
        const nav = await inspectNav(page, labels ? [...labels] : null);
        expect(nav.broken, "links whose words wrapped inside themselves").toEqual([]);
        expect(nav.overflow, "the page scrolls sideways").toBe(false);
      });
    }
  }
}

// The design intent: on the home page, at ordinary laptop widths, the nav is
// one tidy row. A new label or a tighter font that stops it fitting should be a
// conscious decision, not a surprise.
for (const width of [1440, 1536]) {
  test(`home nav fits on one row @ ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openAndSettle(page, "/");
    const nav = await inspectNav(page, null);
    expect(nav.rows).toBe(1);
  });
}

for (const width of [375, 768, 1024, 1440]) {
  test(`header positions stay consistent between pages @ ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    let original: { x: number; y: number; width: number; height: number }[] | undefined;

    for (const path of NAV_PATHS) {
      await openAndSettle(page, path);
      const positions = await page.locator(".header > .brand, .header nav > *, .header-tools").evaluateAll((items) =>
        items.map((item) => {
          const { x, y, width, height } = item.getBoundingClientRect();
          return { x, y, width, height };
        }),
      );
      original ??= positions;
      expect(positions, `header items moved on ${path}`).toEqual(original);
      expect((await inspectNav(page, null)).overflow, `${path} scrolls sideways`).toBe(false);

      if (width === 1440) {
        expect((await inspectNav(page, null)).rows, `${path} pushed a link onto another row`).toBe(1);
      } else {
        const layout = await page.locator(".header").evaluate((header) => {
          const brand = header.querySelector(".brand")!.getBoundingClientRect();
          const nav = header.querySelector("nav")!.getBoundingClientRect();
          return { brandLeft: brand.left, brandBottom: brand.bottom, navLeft: nav.left, navTop: nav.top };
        });
        expect(layout.navLeft).toBeCloseTo(layout.brandLeft, 0);
        expect(layout.navTop).toBeGreaterThan(layout.brandBottom);
      }
    }
  });
}

test("decode effect: a translator never sees scrambled text", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // Sample, every frame from the start of the page, what a compliant translator
  // would read in the first eyebrow label: text nodes outside translate="no".
  await page.addInitScript(() => {
    const store = { views: new Set<string>(), ghosts: new Set<string>() };
    (window as unknown as { __decode: typeof store }).__decode = store;
    const view = (root: Element) => {
      const out: string[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.parentElement?.closest('[translate="no"], .notranslate')) continue;
        if (node.data.trim()) out.push(node.data);
      }
      return out.join("");
    };
    const loop = () => {
      const el = document.querySelector(".eyebrow");
      if (el) {
        store.views.add(view(el));
        el.querySelectorAll("x-glyphs").forEach((ghost) => store.ghosts.add(ghost.textContent ?? ""));
      }
      if (performance.now() < 3000) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
  await page.goto("/about");
  await page.waitForTimeout(3300);

  const result = await page.evaluate(() => {
    const store = (window as unknown as { __decode: { views: Set<string>; ghosts: Set<string> } }).__decode;
    return {
      views: [...store.views],
      ghosts: [...store.ghosts],
      final: document.querySelector(".eyebrow")?.textContent ?? "",
      leftover: document.querySelectorAll("x-glyphs").length,
    };
  });

  expect(result.final, "the label ends up with its real text").not.toBe("");
  // Every snapshot a translator could take is either the real text or empty —
  // never random glyphs.
  for (const view of result.views) expect(["", result.final]).toContain(view);
  // ...while the effect itself still plays (on the ghost).
  expect(
    result.ghosts.some((g) => g !== result.final),
    "the scramble animation never showed anything",
  ).toBe(true);
  expect(result.leftover, "ghost elements left behind").toBe(0);
});

test("decode effect: hovering the logo never changes the header's layout", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openAndSettle(page, "/");
  const result = await page.evaluate(async () => {
    const brand = document.querySelector(".header .brand") as HTMLElement;
    const nav = document.querySelector(".header nav") as HTMLElement;
    const widths = new Set<number>();
    const navHeights = new Set<number>();
    let ghosts = 0;
    brand.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, relatedTarget: document.body }));
    const t0 = performance.now();
    while (performance.now() - t0 < 1000) {
      widths.add(Math.round(brand.getBoundingClientRect().width * 2) / 2);
      navHeights.add(Math.round(nav.getBoundingClientRect().height));
      ghosts = Math.max(ghosts, brand.querySelectorAll("x-glyphs").length);
      await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    }
    return { widths: [...widths], navHeights: [...navHeights], ghosts, text: brand.textContent };
  });
  expect(result.ghosts, "the hover effect never ran").toBeGreaterThan(0);
  expect(result.widths, "the logo changed width while the effect played").toHaveLength(1);
  expect(result.navHeights, "the nav changed height while the effect played").toHaveLength(1);
  expect(result.text).toBe("Артём Чайковский—Портфолио");
});
