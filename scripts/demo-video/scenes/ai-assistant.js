// Scene "AI-ассистент": the chat assistant of this very site, answering three
// questions. The answers are not written for the video: they were recorded from
// the working /api/chat by scripts/demo-video/capture-assistant.mjs and are
// replayed here word for word (fixtures/assistant.json says when and with which
// model). Side cards show where the assistant's knowledge comes from and the
// habits worth noticing — each one lights up when the answer that shows it is done.
import { appear, easeOut, h, mountChrome, mountCursor, seg, show, typed } from "./common.js";

export const title = "AI-ассистент";
export const duration = 24; // replaced by the real length from the fixture, see mount()
export const posterTime = 20;

const TYPE_Q_CPS = 24;
const TYPE_A_CPS = 210;
const HOLD = [1.5, 2.0, 3.4]; // seconds the finished answer stays before the next question

// Links the real widget makes clickable: known routes and the e-mail address.
const LINK = /(\/(?:estimate|order|skills|demo|services|contact|resume|process|about|automation|privacy)(?![\w/-])|[\w.+-]+@[\w-]+\.[\w.]+)/g;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const linked = (text) => esc(text).replace(LINK, '<a href="#">$1</a>');

function plan(turns) {
  let t = 0.9;
  return turns.map((turn, i) => {
    const typeFrom = t;
    const typeTo = typeFrom + turn.question.length / TYPE_Q_CPS;
    const sendAt = typeTo + 0.35;
    const dotsFrom = sendAt + 0.1;
    const answerFrom = dotsFrom + 1.0;
    const answerTo = answerFrom + turn.answer.length / TYPE_A_CPS;
    t = answerTo + (HOLD[i] ?? 2);
    return { typeFrom, typeTo, sendAt, dotsFrom, answerFrom, answerTo, end: t };
  });
}

export async function mount(frame) {
  const fixture = await (await fetch("../fixtures/assistant.json")).json();
  const turns = fixture.turns;
  const steps = plan(turns);
  const total = steps[steps.length - 1].end;

  const chrome = mountChrome(frame, {
    steps: [
      { from: 0, to: steps[0].answerFrom, text: "Задаём вопрос обычными словами" },
      { from: steps[0].answerFrom, to: steps[1].answerFrom, text: "Ассистент отвечает по тексту сайта" },
      { from: steps[1].answerFrom, to: steps[2].answerFrom, text: "Цену не выдумывает — отправляет к заявке" },
      { from: steps[2].answerFrom, to: 99, text: "О серверах честно: публичного кода нет" },
    ],
  });

  // ---- the widget ----------------------------------------------------------------
  const bubbles = turns.flatMap(() => [h("div", { class: "msg me" }), h("div", { class: "msg bot" })]);
  const pending = h("div", { class: "msg bot" }, h("span", { class: "ai-wait" }, "Печатает"), h("span", { class: "dots" }, h("i"), h("i"), h("i")));
  const dots = [...pending.querySelectorAll("i")];
  const log = h("div", { class: "chat-log ai-log" }, ...bubbles, pending);
  const inputBox = h("div", { class: "input-box" });
  const key = h("div", { class: "ai-key" }, "Enter ⏎");
  const widget = h(
    "div",
    { class: "win ai-widget" },
    h("div", { class: "ai-head" }, h("div", {}, h("div", { class: "ai-title" }, "Чат с ИИ"), h("div", { class: "ai-sub" }, "DeepSeek через OpenRouter — не Артём")), h("div", { class: "ai-x" }, "×")),
    log,
    h("div", { class: "input-row" }, inputBox, h("div", { class: "send-btn", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 19V5m0 0-6 6m6-6 6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' })),
    key,
  );

  // ---- side cards -------------------------------------------------------------------
  const sources = ["Услуги", "Процесс работы", "Реальные проекты", "Навыки и резюме", "Карта сайта"];
  const known = h(
    "div",
    { class: "ai-card ai-card-l" },
    h("div", { class: "ai-card-title" }, "Откуда ответы"),
    h("p", {}, "В инструкцию подставляется тот же текст, что показан на страницах сайта:"),
    h("div", { class: "ai-tags" }, ...sources.map((s) => h("span", {}, s))),
    h("p", { class: "ai-note" }, `Ответы записаны с работающего чата этого сайта (${fixture.capturedAt}, ${fixture.model}) и проигрываются без правок.`),
  );
  const habits = [
    { at: 1, text: "Цен не придумывает — отправляет к заявке" },
    { at: 1, text: "Ссылается только на настоящие страницы" },
    { at: 2, text: "Честно отмечает «Практика без кода»" },
  ].map((hbt) => ({ ...hbt, el: h("div", { class: "ai-habit" }, h("i", {}, "✓"), h("span", {}, hbt.text)) }));
  const behaviour = h("div", { class: "ai-card ai-card-r" }, h("div", { class: "ai-card-title" }, "На что обратить внимание"), ...habits.map((x) => x.el));
  chrome.stage.append(known, widget, behaviour);

  const inputPt = (() => {
    const r = inputBox.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height / 2 };
  })();
  const cursor = mountCursor(
    frame,
    [
      { t: 0.1, x: 1010, y: 470 },
      { t: 0.7, x: inputPt.x + 90, y: inputPt.y + 4 },
      { t: total, x: inputPt.x + 90, y: inputPt.y + 4 },
    ],
    [0.75],
  );

  function render(t) {
    chrome.update(t);
    let typing = false;
    let wait = false;
    let current = null;
    turns.forEach((turn, i) => {
      const s = steps[i];
      const me = bubbles[i * 2];
      const bot = bubbles[i * 2 + 1];
      me.textContent = turn.question;
      appear(me, t, s.sendAt);
      bot.innerHTML = linked(typed(turn.answer, t, s.answerFrom, TYPE_A_CPS));
      show(bot, t >= s.answerFrom);
      if (t >= s.answerFrom) bot.style.opacity = "1";
      if (t >= s.typeFrom && t < s.sendAt) {
        typing = true;
        current = typed(turn.question, t, s.typeFrom, TYPE_Q_CPS);
      }
      if (t >= s.dotsFrom && t < s.answerFrom) wait = true;
    });

    const caret = `<span class="caret" style="opacity:${Math.floor(t * 2.4) % 2 === 0 ? 1 : 0}"></span>`;
    inputBox.classList.toggle("focus", t >= 0.75);
    inputBox.innerHTML = typing ? esc(current) + caret : t >= 0.75 ? caret : '<span class="ph">Сообщение…</span>';

    show(pending, wait);
    dots.forEach((d, i) => (d.style.opacity = String(0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 9 - i * 0.9)))));

    // the Enter keycap flashes at every send
    const flash = steps.find((s) => t >= s.sendAt - 0.25 && t <= s.sendAt + 0.15);
    key.style.opacity = flash ? "1" : "0";

    habits.forEach((x) => {
      const on = t >= steps[x.at].answerTo;
      x.el.classList.toggle("on", on);
    });
    known.style.opacity = String(easeOut(seg(t, 0.1, 0.6)));
    behaviour.style.opacity = String(easeOut(seg(t, 0.3, 0.8)));

    cursor.update(t);
  }

  // duration and poster come from the recorded answers, not from constants
  return { render, duration: total, posterTime: steps[2].answerTo - 0.1 };
}
