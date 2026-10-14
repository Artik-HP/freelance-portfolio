// Scene "Excel-агент": a spreadsheet on the left, the agent's web chat on the
// right. The user asks for a supplier order in plain words; the agent reads the
// stock sheet, finds the positions below their minimum, works out the order and
// hands back a new file — the original is never touched.
//
// The wording follows what AI_Agent_Artik documents about its Excel tool (order
// for the supplier from stock and price lists, thresholds kept in config.yaml,
// "the source file is not changed, the result is a new workbook"). The products
// and numbers are invented test data, and the video says so.
import { appear, centerOf, easeOut, h, mountChrome, mountCursor, seg, show, typed } from "./common.js";

export const title = "Excel-агент";
export const duration = 16.5;
export const posterTime = 11.4;

const ROWS = [
  ["TS-101", "Шампунь питательный 250 мл", 4, 10, 38],
  ["TS-102", "Кондиционер для волос 250 мл", 22, 10, 15],
  ["TS-205", "Крем для рук 75 мл", 3, 8, 29],
  ["TS-210", "Тканевая маска для лица", 41, 12, 20],
  ["TS-318", "Гель для душа 300 мл", 6, 12, 44],
  ["TS-322", "Жидкое мыло 500 мл", 28, 10, 12],
  ["TS-415", "Масло для тела 150 мл", 2, 6, 17],
  ["TS-418", "Скраб для тела 200 мл", 19, 8, 9],
  ["TS-520", "Бальзам для губ", 5, 15, 52],
].map(([sku, name, stock, min, sold]) => ({ sku, name, stock, min, sold, low: stock < min, order: Math.max(0, sold - stock) }));
const LOW = ROWS.filter((r) => r.low);
const TOTAL = LOW.reduce((sum, r) => sum + r.order, 0);

// moments, in seconds
const T = {
  typeFrom: 1.0,
  typeTo: 3.0,
  send: 3.25,
  readAt: 3.7,
  scanFrom: 3.9,
  scanTo: 6.0,
  foundAt: 6.15,
  fillFrom: 6.7,
  tabAt: 9.0,
  rowsFrom: 9.35,
  totalAt: 10.7,
  doneAt: 11.1,
  chipClick: 13.0,
};
const USER_TEXT = "Подготовь заказ поставщику по остаткам";

const STEPS = [
  { from: 0, to: 3.6, text: "Просим подготовить заказ обычной фразой" },
  { from: 3.6, to: 6.15, text: "Агент читает таблицу и находит позиции ниже минимума" },
  { from: 6.15, to: 11.1, text: "Считает заказ по правилам из настроек" },
  { from: 11.1, to: 99, text: "Отдаёт готовый файл — исходный остаётся нетронутым" },
];

export function mount(frame) {
  const chrome = mountChrome(frame, { steps: STEPS });

  // ---- spreadsheet ---------------------------------------------------------
  const sheet1 = h("div", { class: "xl-sheet" });
  const head1 = h("div", { class: "xl-row xl-head cols1" });
  ["", "Артикул", "Товар", "Остаток", "Мин.", "Продано, 30 дн.", "К заказу"].forEach((c, i) =>
    head1.append(h("div", { class: "xl-cell" + (i >= 3 ? " num" : "") }, c)),
  );
  sheet1.append(head1);
  const rows = ROWS.map((r, i) => {
    const order = h("div", { class: "xl-cell num ord" });
    const el = h(
      "div",
      { class: "xl-row cols1" },
      h("div", { class: "xl-cell rn" }, String(i + 1)),
      h("div", { class: "xl-cell mono" }, r.sku),
      h("div", { class: "xl-cell" }, r.name),
      h("div", { class: "xl-cell num" }, String(r.stock)),
      h("div", { class: "xl-cell num" }, String(r.min)),
      h("div", { class: "xl-cell num" }, String(r.sold)),
      order,
    );
    sheet1.append(el);
    return { el, order, r };
  });

  const sheet2 = h("div", { class: "xl-sheet" });
  const head2 = h("div", { class: "xl-row xl-head cols2" });
  ["", "Артикул", "Товар", "Заказать, шт."].forEach((c, i) => head2.append(h("div", { class: "xl-cell" + (i === 3 ? " num" : "") }, c)));
  sheet2.append(head2);
  const rows2 = LOW.map((r, i) => {
    const qty = h("div", { class: "xl-cell num strong" }, String(r.order));
    const el = h(
      "div",
      { class: "xl-row cols2" },
      h("div", { class: "xl-cell rn" }, String(i + 1)),
      h("div", { class: "xl-cell mono" }, r.sku),
      h("div", { class: "xl-cell" }, r.name),
      qty,
    );
    sheet2.append(el);
    return el;
  });
  const totalVal = h("div", { class: "xl-cell num strong" }, "0");
  const totalRow = h("div", { class: "xl-row cols2 xl-total" }, h("div", { class: "xl-cell rn" }), h("div", { class: "xl-cell" }), h("div", { class: "xl-cell" }, "Итого"), totalVal);
  sheet2.append(totalRow);

  const tabs = ["Остатки", "Прайс", "Заказ"].map((name, i) => h("div", { class: "xl-tab" + (i === 0 ? " on" : "") }, name));
  const status = h("div", { class: "xl-status" });
  const book = h(
    "div",
    { class: "win xl-win" },
    h("div", { class: "win-bar" }, h("i", { class: "d" }), h("i", { class: "d" }), h("i", { class: "d" }), h("span", { class: "t" }, "остатки_тест.xlsx"), h("span", { class: "r" }, "тестовые данные")),
    h("div", { class: "xl-tabs" }, ...tabs),
    h("div", { class: "xl-body" }, sheet1, sheet2),
    status,
  );

  // ---- the agent's chat -----------------------------------------------------
  const mUser = h("div", { class: "msg me" });
  const mRead = h("div", { class: "msg bot" });
  const mFound = h("div", { class: "msg bot" });
  const mDone = h("div", { class: "msg bot" });
  const chip = h(
    "div",
    { class: "file-chip" },
    h("div", { class: "file-ico", html: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M7 3.5h7l4 4v13H7v-17Z" stroke="#7ee0a8" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 12l4 5m0-5l-4 5" stroke="#7ee0a8" stroke-width="1.7" stroke-linecap="round"/></svg>' }),
    h("div", { class: "file-name" }, "заказ_поставщику.xlsx"),
    h("div", { class: "file-act" }, "Скачать"),
  );
  const chipAct = chip.querySelector(".file-act");
  mDone.append(h("div", {}, "Готово: заказ на 5 позиций, всего 160 шт. Исходный файл не изменён — результат сохранён отдельно."), chip);
  const log = h("div", { class: "chat-log xl-log" }, mUser, mRead, mFound, mDone);
  const inputBox = h("div", { class: "input-box" });
  const sendBtn = h("div", { class: "send-btn", html: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 19V5m0 0-6 6m6-6 6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  const agent = h(
    "div",
    { class: "win xl-agent" },
    h("div", { class: "agent-head" }, h("div", { class: "agent-ava" }, "AI"), h("div", {}, h("div", { class: "agent-name" }, "AI-агент"), h("div", { class: "agent-sub" }, "веб-интерфейс · Excel")), h("div", { class: "agent-live" }, "● онлайн")),
    log,
    h("div", { class: "input-row" }, inputBox, sendBtn),
  );
  chrome.stage.append(book, agent);

  // Measure the pointer's targets once, with every bubble laid out as in the
  // final state, then put things back.
  [mUser, mRead, mFound, mDone].forEach((m) => show(m, true));
  mUser.textContent = USER_TEXT;
  const inputPt = centerOf(inputBox);
  const sendPt = centerOf(sendBtn);
  const chipPt = centerOf(chipAct);
  mUser.textContent = "";

  const cursor = mountCursor(
    frame,
    [
      { t: 0.2, x: 1060, y: 330 },
      { t: 0.95, x: inputPt.x + 150, y: inputPt.y + 6 },
      { t: 3.0, x: inputPt.x + 150, y: inputPt.y + 6 },
      { t: 3.25, x: sendPt.x, y: sendPt.y },
      { t: 4.3, x: 1205, y: 300 },
      { t: 12.1, x: 1205, y: 300 },
      { t: 12.95, x: chipPt.x, y: chipPt.y },
      { t: 16.5, x: chipPt.x, y: chipPt.y },
    ],
    [1.0, T.send, T.chipClick],
  );

  function render(t) {
    chrome.update(t);

    // -- what the user typed ---------------------------------------------------
    const sent = t >= T.send;
    const typedText = sent ? "" : typed(USER_TEXT, t, T.typeFrom, 20);
    inputBox.classList.toggle("focus", t >= 1.0 && !sent);
    const caret = `<span class="caret" style="opacity:${Math.floor(t * 2.4) % 2 === 0 ? 1 : 0}"></span>`;
    inputBox.innerHTML = typedText ? typedText + caret : t >= 1.0 && !sent ? caret : '<span class="ph">Напишите задачу агенту…</span>';
    mUser.textContent = USER_TEXT;
    appear(mUser, t, T.send);

    // -- the agent reads, then reports -------------------------------------------
    const reading = t >= T.readAt && t < T.foundAt;
    mRead.textContent = reading ? "Читаю файл остатки_тест.xlsx, лист «Остатки»…" : "Прочитал лист «Остатки»: 9 позиций.";
    appear(mRead, t, T.readAt);
    mFound.textContent = "Нашёл 5 позиций ниже минимума. Считаю заказ по правилу из настроек: продажи за 30 дней минус остаток.";
    appear(mFound, t, T.foundAt);
    appear(mDone, t, T.doneAt);

    // -- the sheet ---------------------------------------------------------------
    const scan = seg(t, T.scanFrom, T.scanTo) * (ROWS.length + 0.001);
    rows.forEach(({ el, order, r }, i) => {
      const scanning = t >= T.scanFrom && t < T.scanTo;
      el.classList.toggle("seen", scanning && i < scan - 1);
      el.classList.toggle("cur", scanning && i >= scan - 1 && i < scan);
      const found = t >= T.foundAt;
      el.classList.toggle("low", found && r.low);
      el.classList.toggle("dim", found && !r.low);
      const k = LOW.indexOf(r);
      const p = r.low && k >= 0 ? easeOut(seg(t, T.fillFrom + k * 0.3, T.fillFrom + k * 0.3 + 0.7)) : 0;
      order.textContent = r.low && p > 0 ? String(Math.round(r.order * p)) : "";
    });

    const onOrder = t >= T.tabAt;
    show(sheet1, !onOrder);
    show(sheet2, onOrder);
    tabs[0].classList.toggle("on", !onOrder);
    tabs[2].classList.toggle("on", onOrder);
    tabs[2].style.display = t >= T.tabAt - 0.35 ? "" : "none";
    tabs[2].style.opacity = String(easeOut(seg(t, T.tabAt - 0.35, T.tabAt - 0.05)));
    rows2.forEach((el, i) => appear(el, t, T.rowsFrom + i * 0.22, 6, 0.25));
    appear(totalRow, t, T.totalAt, 6, 0.3);
    totalVal.textContent = String(Math.round(TOTAL * easeOut(seg(t, T.totalAt, T.totalAt + 0.7))));
    status.textContent = onOrder ? `Лист «Заказ» · позиций: ${LOW.length} · итого: ${TOTAL} шт.` : `Лист «Остатки» · строк: ${ROWS.length}`;

    // -- the file chip -------------------------------------------------------------
    const downloaded = t >= T.chipClick + 0.1;
    chip.classList.toggle("done", downloaded);
    chipAct.textContent = downloaded ? "Скачано ✓" : "Скачать";
    chip.classList.toggle("hover", t >= T.chipClick - 0.5 && !downloaded);

    cursor.update(t);
  }

  return { render };
}
