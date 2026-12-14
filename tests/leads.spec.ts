import { test, expect, type Locator, type Page } from "@playwright/test";
import { buildLeadMessage, TELEGRAM_TEXT_LIMIT } from "../src/lib/leads/format";
import { LEAD_LIMITS } from "../src/lib/leads/options";
import { checkRate, clientKey, resetRateLimits } from "../src/lib/leads/rate-limit";
import { parseContact, parseLeadForm } from "../src/lib/leads/schema";
import { deliverToOwner } from "../src/lib/leads/telegram";
import { FAIL_MARKER, MOCK_BASE, recordedMessages } from "./support/telegram-mock";

// The order form, end to end: validation, the one-line contact field, what the
// owner receives in Telegram (a stand-in server, see tests/support), every way
// delivery can fail, and the guards against spam. The app under test is started
// with the stand-in's address in playwright.config.ts.

let counter = 0;
const unique = () => `T${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  return data;
};
const VALID = {
  name: "Тестовый Клиент",
  contact: "@test_client",
  projectType: "telegram-bot",
  description: "Нужен Telegram-бот, который принимает файл Excel и возвращает заказ поставщику.",
  deadline: "month",
  budget: "до 30 000 ₽",
  consent: "on",
};

// ---------------------------------------------------------------- the pure parts
test.describe("order form: validation and formatting", () => {
  test("one contact field takes an e-mail, a Telegram handle or a phone", () => {
    expect(parseContact("anna@example.com")).toEqual({ kind: "email", value: "anna@example.com" });
    expect(parseContact("  @anna_test ")).toEqual({ kind: "telegram", value: "@anna_test" });
    expect(parseContact("https://t.me/anna_test")).toEqual({ kind: "telegram", value: "@anna_test" });
    expect(parseContact("t.me/anna_test/")).toEqual({ kind: "telegram", value: "@anna_test" });
    expect(parseContact("+380 50 944 69 12")).toEqual({ kind: "phone", value: "+380509446912" });
    expect(parseContact("(050) 944-69-12")).toEqual({ kind: "phone", value: "0509446912" });
  });

  test("…and refuses anything that could be anything", () => {
    for (const bad of ["", "anna", "@ab", "@1anna", "a@b", "@@anna", "12345", "+1234567890123456", "call me maybe"]) {
      expect(parseContact(bad), JSON.stringify(bad)).toBeNull();
    }
  });

  test("a complete form passes and comes back cleaned", () => {
    const parsed = parseLeadForm(form({ ...VALID, name: "  Анна\u0000   Иванова ", description: VALID.description + "\r\n\r\n\r\n\r\nЕщё строка" }));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.lead.name).toBe("Анна Иванова");
    expect(parsed.lead.description).toBe(VALID.description + "\n\nЕщё строка");
    expect(parsed.lead.kind).toBe("order");
    expect(parsed.lead.source).toBe("order-page");
  });

  test("every required field gets its own message, empty before too-short", () => {
    const parsed = parseLeadForm(form({}));
    expect(parsed.ok).toBe(false);
    if (parsed.ok) return;
    expect(parsed.errors).toMatchObject({
      name: "Введите имя.",
      contact: "Укажите, как с вами связаться.",
      projectType: "Выберите тип проекта.",
      description: "Опишите задачу.",
      consent: "Нужно согласие на передачу заявки.",
    });
    const short = parseLeadForm(form({ ...VALID, description: "Нужен бот" }));
    expect(short.ok).toBe(false);
    if (!short.ok) expect(short.errors.description).toMatch(/подробнее/);
  });

  test("an unknown type, deadline or source is rejected or replaced, never trusted", () => {
    const bad = parseLeadForm(form({ ...VALID, projectType: "hacking", deadline: "yesterday" }));
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(Object.keys(bad.errors).sort()).toEqual(["deadline", "projectType"]);
    const parsed = parseLeadForm(form({ ...VALID, source: "<script>" }));
    expect(parsed.ok && parsed.lead.source).toBe("order-page");
  });

  test("the estimate brief may be longer than a hand-written description", () => {
    const long = "Суть проекта: " + "а".repeat(LEAD_LIMITS.description.max + 500);
    expect(parseLeadForm(form({ ...VALID, description: long })).ok).toBe(false);
    const estimate = parseLeadForm(form({ ...VALID, kind: "estimate", source: "estimate", description: long }));
    expect(estimate.ok).toBe(true);
    if (estimate.ok) expect(estimate.lead.kind).toBe("estimate");
  });

  test("the Telegram message is plain text, complete and within Telegram's limit", () => {
    const parsed = parseLeadForm(form({ ...VALID, description: "*жирный* <b>тег</b> " + "я".repeat(3000), kind: "estimate", source: "estimate" }));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const text = buildLeadMessage(parsed.lead);
    expect(text.length).toBeLessThanOrEqual(TELEGRAM_TEXT_LIMIT);
    expect(text).toContain("Заявка после расчёта стоимости");
    expect(text).toContain("Имя: Тестовый Клиент");
    expect(text).toContain("Связь: @test_client (Telegram)");
    expect(text).toContain("Тип проекта: Telegram-бот");
    expect(text).toContain("Бюджет: до 30 000 ₽");
    expect(text).toContain("<b>тег</b>"); // untouched: no parse_mode, so it stays text

    const order = buildLeadMessage({ ...parsed.lead, kind: "order", source: "hero", budget: "" });
    expect(order).toContain("Заявка на разработку");
    expect(order).toContain("Бюджет: не указан");
    expect(order).toContain("Откуда: главная, кнопка в первом экране");

    // whatever the input, the message is cut to fit rather than refused by Telegram
    const huge = buildLeadMessage({ ...parsed.lead, description: "ы".repeat(9000) });
    expect(huge.length).toBeLessThanOrEqual(TELEGRAM_TEXT_LIMIT);
    expect(huge.endsWith("…")).toBe(true);
  });

  test("the rate limiter allows a number of hits per window and then waits", () => {
    resetRateLimits();
    const t0 = 1_000_000;
    for (let i = 0; i < 3; i++) expect(checkRate("k", 3, 1000, t0 + i).allowed).toBe(true);
    const blocked = checkRate("k", 3, 1000, t0 + 10);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterMs).toBeGreaterThan(0);
    expect(checkRate("other", 3, 1000, t0 + 10).allowed).toBe(true);
    expect(checkRate("k", 3, 1000, t0 + 1001).allowed).toBe(true); // the first hit has left the window
    resetRateLimits();
  });

  test("the client address comes from the host's forwarded header", () => {
    expect(clientKey(new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(clientKey(new Headers({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
    expect(clientKey(new Headers())).toBe("local");
  });
});

// ---------------------------------------------------------- the delivery channel
test.describe.serial("delivery to the owner", () => {
  const saved = { ...process.env };
  test.afterEach(() => {
    for (const key of ["TELEGRAM_LEADS_BOT_TOKEN", "TELEGRAM_LEADS_CHAT_ID", "TELEGRAM_API_BASE"]) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  });

  test("without a token and a chat the result is 'not configured', and nothing is sent", async () => {
    delete process.env.TELEGRAM_LEADS_BOT_TOKEN;
    delete process.env.TELEGRAM_LEADS_CHAT_ID;
    process.env.TELEGRAM_API_BASE = MOCK_BASE;
    const before = (await recordedMessages()).length;
    expect(await deliverToOwner("hello")).toEqual({ ok: false, reason: "not_configured" });
    expect((await recordedMessages()).length).toBe(before);
  });

  test("an API base that is neither https nor localhost counts as not configured", async () => {
    process.env.TELEGRAM_LEADS_BOT_TOKEN = "t";
    process.env.TELEGRAM_LEADS_CHAT_ID = "1";
    for (const base of ["http://example.com", "ftp://127.0.0.1", "not a url"]) {
      process.env.TELEGRAM_API_BASE = base;
      expect(await deliverToOwner("hello"), base).toEqual({ ok: false, reason: "not_configured" });
    }
  });

  test("a message that Telegram accepts is delivered once, to the right chat", async () => {
    process.env.TELEGRAM_LEADS_BOT_TOKEN = "tok-123";
    process.env.TELEGRAM_LEADS_CHAT_ID = "-100777";
    process.env.TELEGRAM_API_BASE = MOCK_BASE;
    const marker = unique();
    expect(await deliverToOwner(`проверка ${marker}`)).toEqual({ ok: true });
    const hits = (await recordedMessages()).filter((m) => m.text.includes(marker));
    expect(hits).toEqual([{ token: "tok-123", chat_id: "-100777", text: `проверка ${marker}` }]);
  });

  test("a message Telegram refuses is a failure, not a success", async () => {
    process.env.TELEGRAM_LEADS_BOT_TOKEN = "t";
    process.env.TELEGRAM_LEADS_CHAT_ID = "1";
    process.env.TELEGRAM_API_BASE = MOCK_BASE;
    expect(await deliverToOwner(`x ${FAIL_MARKER}`)).toEqual({ ok: false, reason: "failed" });
  });

  test("an unreachable Telegram is a failure too", async () => {
    process.env.TELEGRAM_LEADS_BOT_TOKEN = "t";
    process.env.TELEGRAM_LEADS_CHAT_ID = "1";
    process.env.TELEGRAM_API_BASE = "http://127.0.0.1:9"; // nothing listens there
    expect(await deliverToOwner("hello")).toEqual({ ok: false, reason: "failed" });
  });
});

// ------------------------------------------------------------ in the browser
async function newVisitor(page: Page) {
  // A distinct "address" per test: the server's per-address limit is 5 an hour.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${(counter++ % 200) + 1}.${Math.floor(Math.random() * 250) + 1}.${Math.floor(Math.random() * 250) + 1}` });
}

function leadForm(page: Page): Locator {
  return page.locator("form.lead-form").first();
}

async function fill(page: Page, over: Partial<typeof VALID> = {}) {
  const f = leadForm(page);
  const v = { ...VALID, ...over };
  await f.getByLabel(/Как вас зовут/).fill(v.name);
  await f.getByLabel(/Как с вами связаться/).fill(v.contact);
  await f.getByLabel(/Что нужно сделать/).selectOption(v.projectType);
  await f.getByLabel(/Опишите задачу/).fill(v.description);
  await f.getByLabel(/Согласен/).check();
}

// The server rejects a submission that comes within 2.5 s of the form appearing;
// a test is faster than a person, so it clears the timestamp (an absent one is
// not checked) — except in the test that is about exactly that.
async function skipFillTimeCheck(page: Page) {
  await leadForm(page).evaluate((f) => {
    ((f as HTMLFormElement).elements.namedItem("startedAt") as HTMLInputElement).value = "";
  });
}

async function submit(page: Page) {
  await skipFillTimeCheck(page);
  await leadForm(page).getByRole("button", { name: "Отправить заявку" }).click();
}

test.describe("/order in the browser", () => {
  test.beforeEach(async ({ page }) => {
    await newVisitor(page);
    await page.goto("/order");
    await expect(leadForm(page)).toBeVisible();
  });

  test("submitting nothing explains what is missing and lands on the first field", async ({ page }) => {
    await submit(page);
    await expect(page.getByRole("alert").first()).toContainText("заявка пока не отправлена");
    await expect(leadForm(page).getByText("Введите имя.")).toBeVisible();
    await expect(leadForm(page).getByText("Нужно согласие на передачу заявки.")).toBeVisible();
    await expect(leadForm(page).getByLabel(/Как вас зовут/)).toBeFocused();
    await expect(leadForm(page).getByLabel(/Как вас зовут/)).toHaveAttribute("aria-invalid", "true");
  });

  test("a complete request is delivered to Telegram and only then reported as sent", async ({ page }) => {
    const marker = unique();
    await fill(page, { description: `${VALID.description} ${marker}` });
    await leadForm(page).getByLabel(/Когда нужно/).selectOption("asap");
    await leadForm(page).getByLabel(/Бюджет/).fill("до 40 000 ₽");
    await submit(page);

    const sent = page.getByRole("heading", { name: "Заявка отправлена" });
    await expect(sent).toBeVisible();
    await expect(sent).toBeFocused();

    const [message] = (await recordedMessages()).filter((m) => m.text.includes(marker));
    expect(message, "the stand-in Telegram got the message").toBeTruthy();
    expect(message.chat_id).toBe("424242");
    expect(message.text).toContain("Заявка на разработку");
    expect(message.text).toContain("Имя: Тестовый Клиент");
    expect(message.text).toContain("Связь: @test_client (Telegram)");
    expect(message.text).toContain("Тип проекта: Telegram-бот");
    expect(message.text).toContain("Срок: Срочно, в ближайшие 2 недели");
    expect(message.text).toContain("Бюджет: до 40 000 ₽");
    expect(message.text).toContain("Откуда: страница «Заказать проект», вкладка «Заявка»");
    expect(message.text).toContain("Язык сайта: русский");
  });

  test("when Telegram refuses, the visitor is told so, keeps every field and gets direct ways to write", async ({ page }) => {
    await fill(page, { description: `${VALID.description} ${FAIL_MARKER}`, contact: "visitor@example.com" });
    await leadForm(page).getByLabel(/Когда нужно/).selectOption("quarter");
    await submit(page);

    const notice = page.locator(".lead-failure");
    await expect(notice).toBeVisible();
    await expect(notice).toContainText("Не удалось доставить заявку");
    await expect(notice).toBeFocused();
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toHaveCount(0);

    // what was typed is still there — including the two <select>s
    await expect(leadForm(page).getByLabel(/Как вас зовут/)).toHaveValue("Тестовый Клиент");
    await expect(leadForm(page).getByLabel(/Как с вами связаться/)).toHaveValue("visitor@example.com");
    await expect(leadForm(page).getByLabel(/Что нужно сделать/)).toHaveValue("telegram-bot");
    await expect(leadForm(page).getByLabel(/Когда нужно/)).toHaveValue("quarter");
    await expect(leadForm(page).getByLabel(/Опишите задачу/)).toHaveValue(new RegExp("Нужен Telegram-бот"));
    await expect(leadForm(page).getByLabel(/Согласен/)).toBeChecked();

    // and the fallback: a mail link carrying the text, a copy button, the phone
    const mailto = await notice.getByRole("link", { name: /Написать письмом/ }).getAttribute("href");
    expect(mailto).toMatch(/^mailto:artik95android@gmail\.com\?subject=/);
    expect(decodeURIComponent(mailto ?? "")).toContain("Тестовый Клиент");
    await expect(notice.getByRole("button", { name: "Скопировать текст заявки" })).toBeVisible();
    await expect(notice.getByRole("link", { name: /Позвонить/ })).toHaveAttribute("href", /^tel:\+/);
  });

  test("the same request sent twice reaches the owner once", async ({ page }) => {
    const marker = unique();
    await fill(page, { description: `${VALID.description} ${marker}` });
    await submit(page);
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();

    await page.getByRole("button", { name: "Отправить ещё одну заявку" }).click();
    await expect(leadForm(page).getByLabel(/Как вас зовут/)).toHaveValue(""); // a fresh form
    await fill(page, { description: `${VALID.description} ${marker}` });
    await submit(page);
    await expect(page.getByRole("heading", { name: "Эта заявка уже отправлена" })).toBeVisible();
    expect((await recordedMessages()).filter((m) => m.text.includes(marker))).toHaveLength(1);
  });

  test("a script that fills the hidden field is not delivered", async ({ page }) => {
    const marker = unique();
    await fill(page, { description: `${VALID.description} ${marker}` });
    await leadForm(page).evaluate((f) => {
      ((f as HTMLFormElement).elements.namedItem("hp_note") as HTMLInputElement).value = "http://spam.example";
    });
    await submit(page);
    await expect(page.locator(".lead-failure")).toContainText("Не удалось отправить заявку");
    expect((await recordedMessages()).filter((m) => m.text.includes(marker))).toHaveLength(0);
  });

  test("a submission within a moment of the form appearing is held back", async ({ page }) => {
    const marker = unique();
    await fill(page, { description: `${VALID.description} ${marker}` });
    // the form claims it was opened just now
    await leadForm(page).evaluate((f) => {
      ((f as HTMLFormElement).elements.namedItem("startedAt") as HTMLInputElement).value = String(Date.now());
    });
    await leadForm(page).getByRole("button", { name: "Отправить заявку" }).click();
    await expect(page.locator(".lead-failure")).toContainText("слишком быстро");
    expect((await recordedMessages()).filter((m) => m.text.includes(marker))).toHaveLength(0);
    // …and a person who simply tries again a moment later gets through
    await page.waitForTimeout(2600);
    await leadForm(page).getByRole("button", { name: "Отправить заявку" }).click();
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();
  });

  test("the sixth request from one address within an hour is refused", async ({ page }) => {
    for (let i = 1; i <= 5; i++) {
      await fill(page, { description: `${VALID.description} лимит ${i} ${unique()}` });
      await submit(page);
      await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();
      await page.getByRole("button", { name: "Отправить ещё одну заявку" }).click();
    }
    await fill(page, { description: `${VALID.description} лимит 6 ${unique()}` });
    await submit(page);
    await expect(page.locator(".lead-failure")).toContainText("слишком много заявок");
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toHaveCount(0);
  });
});

// ------------------------------------------------------- the button and its window
test.describe("«Заказать разработку» on the home page", () => {
  test.beforeEach(async ({ page }) => {
    await newVisitor(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
  });

  test("the three ways to start are in the first screen", async ({ page }) => {
    const hero = page.locator(".hero-cta");
    await expect(hero.getByRole("button", { name: "Заказать разработку" })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Посмотреть демонстрацию" })).toHaveAttribute("href", "/demo");
    await expect(hero.getByRole("link", { name: "Рассчитать стоимость" })).toHaveAttribute("href", "/order#estimate");
    // all three inside the first screen of a real laptop window: 1920×1080 at 125% scaling is
    // 1536 CSS px wide and, minus the browser's own toolbars, about 740 px high
    await page.setViewportSize({ width: 1536, height: 740 });
    await page.goto("/");
    // The bottom edge in the page's own layout (offsetTop chain), not getBoundingClientRect:
    // the hero's blocks rise into place for a second with a translate, and a rect taken
    // during it is up to 26px too low.
    for (const el of [hero.getByRole("button"), hero.getByRole("link").nth(0), hero.getByRole("link").nth(1)]) {
      const bottom = await el.evaluate((node) => {
        let y = (node as HTMLElement).offsetHeight;
        for (let n: HTMLElement | null = node as HTMLElement; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
        return y;
      });
      expect(bottom, "a button of the three is below the fold").toBeLessThan(740);
    }
  });

  test("the button opens the form in a modal window: focus goes in, Escape closes it, focus comes back", async ({ page }) => {
    const trigger = page.locator(".hero-cta").getByRole("button", { name: "Заказать разработку" });
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await trigger.click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Заказать разработку" })).toBeVisible();
    await expect(dialog.getByLabel(/Как вас зовут/)).toBeFocused();

    // a modal: Tab walks the window's own controls and never reaches the header, the
    // page or the chat button behind it (note the window sits inside <main> in the DOM,
    // so "inside main" proves nothing — the test asks whether it is inside the dialog)
    const visited = new Set<string>();
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "body";
        const dialog = el.closest("dialog[open]");
        return dialog ? "dialog:" + [...dialog.querySelectorAll("*")].indexOf(el) : "outside:" + el.tagName + "." + el.className;
      });
      expect(where.startsWith("outside"), "focus escaped the open window: " + where).toBe(false);
      visited.add(where);
    }
    expect(visited.size, "Tab really walked through the form").toBeGreaterThanOrEqual(8);

    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("clicking the dim backdrop closes it, but dragging a selection out of the card does not", async ({ page }) => {
    await page.locator(".hero-cta").getByRole("button", { name: "Заказать разработку" }).click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();

    const field = dialog.getByLabel(/Как вас зовут/);
    const box = (await field.boundingBox())!;
    await page.mouse.move(box.x + 20, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(2, 2); // released over the backdrop
    await page.mouse.up();
    await expect(dialog).toBeVisible();

    await page.mouse.click(4, 4);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("a request sent from the window reaches the owner, and the window can be closed afterwards", async ({ page }) => {
    const marker = unique();
    await page.locator(".hero-cta").getByRole("button", { name: "Заказать разработку" }).click();
    await fill(page, { description: `${VALID.description} ${marker}` });
    await submit(page);
    await expect(page.getByRole("heading", { name: "Заявка отправлена" })).toBeVisible();
    const [message] = (await recordedMessages()).filter((m) => m.text.includes(marker));
    expect(message.text).toContain("Откуда: главная, кнопка в первом экране");
    await page.locator("dialog[open]").getByRole("button", { name: "Закрыть", exact: true }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("what was typed survives closing the window by accident", async ({ page }) => {
    const trigger = page.locator(".hero-cta").getByRole("button", { name: "Заказать разработку" });
    await trigger.click();
    await page.locator("dialog[open]").getByLabel(/Опишите задачу/).fill("Не терять этот текст");
    await page.keyboard.press("Escape");
    await trigger.click();
    await expect(page.locator("dialog[open]").getByLabel(/Опишите задачу/)).toHaveValue("Не терять этот текст");
  });

  test("on a phone the window is the whole screen and nothing overflows", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/");
    await page.getByRole("button", { name: "Заказать разработку" }).first().click();
    const card = page.locator("dialog[open] .order-dialog-card");
    await expect(card).toBeVisible();
    // measure once the entrance animation is over (a rect taken during it is a pixel short)
    await card.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    const box = (await card.boundingBox())!;
    expect(Math.round(box.width)).toBe(375);
    const overflow = await page.evaluate(() => {
      const c = document.querySelector("dialog[open] .order-dialog-card") as HTMLElement;
      return c.scrollWidth > c.clientWidth;
    });
    expect(overflow).toBe(false);
  });
});

test.describe("/order#contacts (formerly /contact)", () => {
  test("offers the three ways to start next to the direct contacts", async ({ page }) => {
    await page.goto("/contact");
    await expect(page).toHaveURL(/\/order#contacts$/);
    await expect(page.getByRole("tab")).toHaveText([/Заявка/, /Оценка с ИИ/, /Контакты/]);
    await expect(page.getByRole("tab", { name: /Контакты/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("link", { name: /artik95android@gmail.com/ }).first()).toBeVisible();
    // the old "the form does not send anything" disclaimer is gone
    await expect(page.locator("main")).not.toContainText("не отправляет данные");
    await expect(page.locator("main")).not.toContainText("пока не принимает заявки");
  });
});
