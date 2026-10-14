// Content of /demo: three short videos. They are scripted scenarios on invented
// test data, built by scripts/demo-video (npm run demo-video), not recordings of
// anybody's working system — every card and the page header say so, and the text
// below (the transcripts, the "based on" lines) is what each video really shows.
// If a video is ever replaced by a genuine screen recording, change `disclosure`
// for that card first, then the file.
//
// The assistant's lines are not typed in here: they come from the fixture the
// video itself replays (recorded from the working /api/chat), so the transcript
// can never differ from what the video shows.
import assistant from "../../scripts/demo-video/fixtures/assistant.json";
// written by the generator next to the videos: the length of every file
import manifest from "../../public/demo/manifest.json";
import { externalProjects } from "@/content/profile";

export type DemoId = "excel-agent" | "telegram-bot" | "ai-assistant";

export interface DemoLink {
  label: string;
  href?: string;
  /** Opens the site's own chat widget instead of navigating. */
  openChat?: boolean;
}

export interface DemoVideo {
  id: DemoId;
  title: string;
  /** The short tag under the player. "Запись" once a file is a genuine screen recording. */
  label: string;
  /** Length in seconds, from public/demo/manifest.json (written by the generator). */
  seconds: number;
  summary: string;
  shows: string[];
  disclosure: string;
  transcript: string[];
  live: DemoLink;
}

const SCENARIO = "Сценарий на тестовых данных";

const agent = externalProjects.find((p) => p.title === "AI_Agent_Artik");

export const demoIntro = {
  lead: "Три коротких ролика без звука: Excel-агент, Telegram-бот и AI-ассистент. У каждого — текстовая версия сценария под видео.",
  note: "Это сценарии на вымышленных тестовых данных, собранные по возможностям проектов из портфолио, — не записи работы систем клиентов и не отчёт о результатах. Реальные проекты — на GitHub, а ассистента из третьего ролика можно спросить прямо здесь, на сайте.",
};

export const demoVideos: DemoVideo[] = [
  {
    id: "excel-agent",
    label: SCENARIO,
    title: "Excel-агент",
    seconds: manifest["excel-agent"].seconds,
    summary:
      "Агент читает таблицу остатков, находит позиции ниже минимума, считает заказ поставщику и отдаёт его отдельным файлом. Исходная книга не меняется.",
    shows: [
      "Задача формулируется обычной фразой, без команд",
      "Позиции ниже минимума подсвечиваются, количество считается по правилу из настроек",
      "Результат — новая книга с итогом; исходный файл остаётся нетронутым",
    ],
    disclosure:
      "Сценарий по документации AI_Agent_Artik (заказ поставщику по остаткам, правила в config.yaml, результат — новая книга). Товары и числа вымышлены.",
    transcript: [
      "Пользователь: Подготовь заказ поставщику по остаткам.",
      "Агент: Читаю файл остатки_тест.xlsx, лист «Остатки»… Прочитал: 9 позиций.",
      "Агент: Нашёл 5 позиций ниже минимума. Считаю заказ по правилу из настроек: продажи за 30 дней минус остаток.",
      "В таблице подсвечены строки TS-101, TS-205, TS-318, TS-415, TS-520; в колонке «К заказу» появляются 34, 26, 38, 15 и 47 шт.",
      "Открывается лист «Заказ»: пять позиций и итог — 160 шт.",
      "Агент: Готово: заказ на 5 позиций, всего 160 шт. Исходный файл не изменён — результат сохранён отдельно. (файл заказ_поставщику.xlsx, пользователь нажимает «Скачать»)",
    ],
    live: {
      label: "Проект AI_Agent_Artik на GitHub ↗",
      href: agent?.url,
    },
  },
  {
    id: "telegram-bot",
    label: SCENARIO,
    title: "Telegram-бот",
    seconds: manifest["telegram-bot"].seconds,
    summary:
      "Пользователь присылает боту файл Excel, выбирает действие кнопкой, подтверждает перенос — и получает готовый план перемещения документом.",
    shows: [
      "Бот принимает файл Excel прямо в чате",
      "Действия предлагаются кнопками, ответ приходит следом",
      "Готовый .xlsx отправляется документом, исходный файл не меняется",
    ],
    disclosure:
      "Сценарий по документации AI_Agent_Artik (приём Excel-файлов в Telegram, кнопки, «что не продалось», перенос между магазинами, ответ .xlsx-документом). Название бота, магазины и числа вымышлены.",
    transcript: [
      "Пользователь отправляет файл остатки_тест.xlsx (38 КБ).",
      "Бот: Файл получен: 1 лист, 214 строк. Что сделать? Кнопки: «Заказ поставщику», «Что не продалось», «Перенос между магазинами».",
      "Пользователь нажимает «Что не продалось».",
      "Бот: Не продалось за 30 дней: 7 позиций, 46 шт. Подготовить перенос на точки, где этот товар продаётся? Кнопки: «Да, подготовить перенос», «Только отчёт».",
      "Пользователь нажимает «Да, подготовить перенос».",
      "Бот отправляет файл перемещение_тест.xlsx (7 строк, 12 КБ): «Готово: план перемещения. Исходный файл не изменён.» Справа показан его фрагмент: маршруты Т1 → Т3, Т1 → Т5, Т2 → Т3, Т4 → Т1 и итог — 46 шт.",
    ],
    live: {
      label: agent?.telegram ? `Бот ${agent.telegram.handle} в Telegram ↗` : "Проект AI_Agent_Artik на GitHub ↗",
      href: agent?.telegram?.url ?? agent?.url,
    },
  },
  {
    id: "ai-assistant",
    label: SCENARIO,
    title: "AI-ассистент",
    seconds: manifest["ai-assistant"].seconds,
    summary:
      "Чат-ассистент этого сайта отвечает на три вопроса: чем занимается разработчик, сколько стоит бот и настраивает ли он серверы. Ответы записаны с работающего чата.",
    shows: [
      "Ответы строятся по тому же тексту, что показан на страницах сайта",
      "Цену ассистент не придумывает, а отправляет к форме заявки и расчёту стоимости",
      "О серверных навыках он говорит честно: публичного кода, который их подтверждает, почти нет",
    ],
    disclosure: `Ответы реальной модели (${assistant.model}), записанные с работающего чата этого сайта ${assistant.capturedAt}; ролик проигрывает их без правок. Вопросы заданы специально для записи.`,
    transcript: assistant.turns.flatMap((turn) => [`Посетитель: ${turn.question}`, `Ассистент: ${turn.answer.replace(/\n{2,}/g, " ").trim()}`]),
    live: { label: "Открыть чат на этом сайте", openChat: true },
  },
];
