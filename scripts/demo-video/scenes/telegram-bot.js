// Scene "Telegram-бот": a chat with a bot in the middle, the file that goes in on
// the left, the file that comes out on the right. The user sends a spreadsheet,
// picks "what did not sell" with a button, accepts the proposed transfer and gets
// a transfer plan as an .xlsx document.
//
// It follows what AI_Agent_Artik documents for its Telegram mode (Excel/CSV files
// are accepted, buttons, "что не продалось", transfers between shops, the result
// is sent as an .xlsx document, the source book is not changed). The bot's name,
// the shops and the numbers are invented test data, and the video says so.
import { appear, centerOf, easeOut, h, mountChrome, mountCursor, seg, show } from "./common.js";

export const title = "Telegram-бот";
export const duration = 17.5;
export const posterTime = 14.2;

const T = {
  fileAt: 1.35,
  typing1: [2.1, 3.1],
  aAt: 3.1,
  click1: 5.9,
  typing2: [6.4, 7.4],
  bAt: 7.4,
  click2: 10.9,
  typing3: [11.4, 12.5],
  cAt: 12.5,
  outAt: 13.2,
};

const STEPS = [
  { from: 0, to: 3.1, text: "Отправляем боту файл Excel" },
  { from: 3.1, to: 7.4, text: "Бот предлагает действия кнопками" },
  { from: 7.4, to: 12.5, text: "Находит залежавшийся товар и предлагает перенос" },
  { from: 12.5, to: 99, text: "Присылает готовый файл — исходный остаётся нетронутым" },
];

const XLSX_ICON =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M7 3.5h7l4 4v13H7v-17Z" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 12l4 5m0-5l-4 5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>';

const MOVES = [
  ["Т1 → Т3", "TS-418", "Скраб для тела", 6],
  ["Т1 → Т5", "TS-322", "Жидкое мыло", 8],
  ["Т2 → Т3", "TS-210", "Тканевая маска", 5],
  ["Т4 → Т1", "TS-102", "Кондиционер", 4],
];

function bubble(kind, ...content) {
  return h("div", { class: `tg-msg tg-${kind}` }, ...content, h("span", { class: "tg-time" }, kind === "out" ? "12:41 ✓✓" : "12:41"));
}
function button(label) {
  return h("div", { class: "tg-btn" }, label);
}

export function mount(frame) {
  const chrome = mountChrome(frame, { steps: STEPS });

  // ---- the phone ---------------------------------------------------------------
  const fileOut = bubble(
    "out",
    h("div", { class: "tg-file" }, h("div", { class: "tg-file-ico", html: XLSX_ICON }), h("div", {}, h("div", { class: "tg-file-name" }, "остатки_тест.xlsx"), h("div", { class: "tg-file-meta" }, "38 КБ"))),
  );
  const btnA = [button("Заказ поставщику"), button("Что не продалось"), button("Перенос между магазинами")];
  const msgA = bubble("in", "Файл получен: 1 лист, 214 строк. Что сделать?", h("div", { class: "tg-kb" }, ...btnA));
  const btnB = [button("Да, подготовить перенос"), button("Только отчёт")];
  const msgB = bubble("in", "Не продалось за 30 дней: 7 позиций, 46 шт. Подготовить перенос на точки, где этот товар продаётся?", h("div", { class: "tg-kb" }, ...btnB));
  const msgC = bubble(
    "in",
    h("div", { class: "tg-file" }, h("div", { class: "tg-file-ico", html: XLSX_ICON }), h("div", {}, h("div", { class: "tg-file-name" }, "перемещение_тест.xlsx"), h("div", { class: "tg-file-meta" }, "7 строк · 12 КБ"))),
    h("div", { class: "tg-after" }, "Готово: план перемещения. Исходный файл не изменён."),
  );
  const typing = bubble("in", h("span", { class: "tg-dots" }, h("i"), h("i"), h("i")));
  typing.querySelector(".tg-time").remove();
  const dots = [...typing.querySelectorAll("i")];

  const chat = h("div", { class: "tg-chat" }, fileOut, msgA, msgB, msgC, typing);
  const phone = h(
    "div",
    { class: "tg-phone" },
    h(
      "div",
      { class: "tg-screen" },
      h("div", { class: "tg-head" }, h("div", { class: "tg-back", html: "‹" }), h("div", { class: "tg-ava" }, "С"), h("div", {}, h("div", { class: "tg-name" }, "Склад-бот"), h("div", { class: "tg-sub" }, "бот"))),
      chat,
      h("div", { class: "tg-input" }, h("span", {}, "Сообщение"), h("span", { class: "tg-clip", html: "⌁" })),
    ),
  );

  // ---- file in (left) and file out (right) -----------------------------------------
  const inCard = h(
    "div",
    { class: "tg-side tg-side-in" },
    h("div", { class: "tg-side-title" }, h("span", {}, "Файл на входе"), h("b", {}, "остатки_тест.xlsx")),
    h("div", { class: "tg-mini" }, ...[["TS-101", "Шампунь питательный", "4"], ["TS-102", "Кондиционер 250 мл", "22"], ["TS-205", "Крем для рук 75 мл", "3"], ["TS-210", "Тканевая маска", "41"], ["…", "…", "…"]].map(([a, b, c]) => h("div", { class: "tg-mini-row" }, h("i", {}, a), h("span", {}, b), h("em", {}, c)))),
    h("div", { class: "tg-side-foot" }, "214 строк · 1 лист"),
  );
  const outCard = h(
    "div",
    { class: "tg-side tg-side-out" },
    h("div", { class: "tg-side-title" }, h("span", {}, "Файл на выходе"), h("b", {}, "перемещение_тест.xlsx")),
    h("div", { class: "tg-mini" }, ...MOVES.map(([route, sku, name, qty]) => h("div", { class: "tg-mini-row mv" }, h("i", {}, route), h("span", {}, `${sku} ${name}`), h("em", {}, String(qty)))), h("div", { class: "tg-mini-row" }, h("i", {}, "…"), h("span", {}, "ещё 3 строки"), h("em", {}, "23"))),
    h("div", { class: "tg-side-foot" }, "Итого к перемещению: 46 шт."),
  );
  chrome.stage.append(inCard, phone, outCard);

  // pointer: it follows the buttons wherever the chat has pushed them
  const rest = { x: 858, y: 300 };
  const cursor = mountCursor(
    frame,
    [
      { t: 0.3, x: 1000, y: 470 },
      { t: 0.9, ...rest },
      { t: 4.9, ...rest },
      { t: 5.85, get: () => centerOf(btnA[1]) },
      { t: 6.9, ...rest },
      { t: 9.9, ...rest },
      { t: 10.85, get: () => centerOf(btnB[0]) },
      { t: 12.0, ...rest },
      { t: 17.5, ...rest },
    ],
    [T.click1, T.click2],
  );

  function render(t) {
    chrome.update(t);

    appear(fileOut, t, T.fileAt);
    appear(msgA, t, T.aAt);
    appear(msgB, t, T.bAt);
    appear(msgC, t, T.cAt);

    // typing indicator: shown while one of its windows is open
    const typingNow = [T.typing1, T.typing2, T.typing3].some(([a, b]) => t >= a && t < b);
    show(typing, typingNow);
    dots.forEach((d, i) => (d.style.opacity = String(0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 9 - i * 0.9)))));

    // pressed buttons stay lit until the next bot message
    btnA.forEach((b, i) => b.classList.toggle("pressed", i === 1 && t >= T.click1 - 0.05));
    btnB.forEach((b, i) => b.classList.toggle("pressed", i === 0 && t >= T.click2 - 0.05));
    btnA.forEach((b, i) => b.classList.toggle("hot", i === 1 && t >= T.click1 - 0.7 && t < T.click1 - 0.05));
    btnB.forEach((b, i) => b.classList.toggle("hot", i === 0 && t >= T.click2 - 0.7 && t < T.click2 - 0.05));

    // the input file card: sent once the file bubble is out
    const sent = t >= T.fileAt;
    inCard.classList.toggle("sent", sent);
    inCard.style.opacity = String(easeOut(seg(t, 0.1, 0.6)) * (sent ? 0.5 : 1));
    inCard.style.transform = `translateX(${(1 - easeOut(seg(t, 0.1, 0.6))) * -24}px)`;

    const p = easeOut(seg(t, T.outAt, T.outAt + 0.5));
    outCard.style.opacity = String(p);
    outCard.style.transform = `translateX(${(1 - p) * 36}px)`;
    outCard.querySelectorAll(".mv").forEach((row, i) => {
      const r = easeOut(seg(t, T.outAt + 0.4 + i * 0.18, T.outAt + 0.4 + i * 0.18 + 0.3));
      row.style.opacity = String(r);
    });

    cursor.update(t);
  }

  return { render };
}
