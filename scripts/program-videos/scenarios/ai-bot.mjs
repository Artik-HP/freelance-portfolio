import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { launchBrowser, programs, root } from "../apps.mjs";
import { recordPage } from "../recorder.mjs";

// The real bot process, talking to the local stand-in for Telegram from its own
// tests: the deployed bot keeps its token and its chats to itself. Every answer
// and button on screen comes from the bot; only the chat window is ours. The
// scenario uses the functions that need no language model, and checks that none
// was asked.
const helpers = path.join(programs, "AI_BOT/tests/helpers");
const require = createRequire(path.join(helpers, "x.js"));
const CHAT = 77;

export async function run(recording, attach) {
  const { FakeTelegram } = require("./fakeTelegram.js");
  const { FakeOpenRouter } = require("./fakeOpenRouter.js");
  const { launchApp } = require("./app.js");
  const tg = await new FakeTelegram().start();
  const or = await new FakeOpenRouter().start();
  const bot = await launchApp({ tg, or, env: { COMPANION_DEFAULT_PERSONA: undefined, BOT_TIMEZONE: "Europe/Kyiv", TZ: "Europe/Kyiv" } });
  process.on("exit", () => bot.child.kill());

  const { browser, page } = await launchBrowser();
  attach(page);
  await page.exposeFunction("toBot", (m) => (m.text ? void tg.message({ chatId: CHAT, text: m.text }) : tg.callback({ chatId: CHAT, data: m.data, messageId: m.id })));
  await page.setContent(await readFile(path.join(root, "scripts/program-videos/chat.html"), "utf8"));
  let seen = 0;
  setInterval(() => {
    for (; seen < tg.calls.length; seen++) {
      const { method, params, messageId } = tg.calls[seen];
      if (method !== "sendMessage" && method !== "editMessageText") continue;
      const markup = typeof params.reply_markup === "string" ? JSON.parse(params.reply_markup) : params.reply_markup;
      page.evaluate((m) => window.fromBot(m), { id: messageId ?? Number(params.message_id), text: params.text, markup }).catch(() => {});
    }
  }, 40);

  const answers = () => tg.texts().length;
  const settle = async (before) => {
    await tg.waitFor(() => answers() > before, 9000, "the bot's answer");
    await tg.quiet(500);
  };
  let before = answers();
  await page.evaluate(() => window.send("/start"));
  await settle(before);
  await tg.quiet(900);

  const d = await recordPage(page, recording);
  const input = page.locator("#input");
  const ask = async (text) => {
    before = answers();
    await d.type(input, text, { delay: 60 });
    await page.keyboard.press("Enter");
    await settle(before);
  };
  const press = async (label) => {
    before = answers();
    await d.click(page.getByRole("button", { name: label }).first());
    await settle(before);
  };
  await d.start();
  recording.step("start");
  await d.pause(2600);
  recording.step("spark");
  await ask("/spark локально");
  await d.pause(5200);
  recording.step("reroll");
  await page.evaluate(() => window.toCard());
  await d.pause(900);
  await press(/^🔁/);
  await d.pause(4200);
  recording.step("modes");
  await ask("/modes");
  await d.pause(4600);
  recording.step("daily");
  await ask("/daily 09:00");
  await d.pause(3200);
  recording.step("site");
  await recording.cut(() => page.goto(`http://127.0.0.1:${bot.port}/`, { waitUntil: "load" }));
  await d.pause(2000);
  const roll = page.getByRole("button", { name: /Бросить|Перебросить/ }).first();
  await d.click(roll);
  await d.pause(2200);
  await d.click(roll);
  await d.pause(2600);
  await d.stop();
  const asked = or.chatRequests().length;
  await browser.close();
  await bot.stop();
  if (asked) throw new Error(`The model was asked ${asked} times: its answers here would be made up`);
}
