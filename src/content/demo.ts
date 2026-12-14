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
//
// The videos are in Russian, so their transcripts stay in Russian in every
// language of the site (a translation would no longer be "what the video
// shows"); the Ukrainian and English pages say so above the transcript.
import assistant from "../../scripts/demo-video/fixtures/assistant.json";
// written by the generator next to the videos: the length of every file
import manifest from "../../public/demo/manifest.json";
import { externalProjects } from "@/content/profile";
import type { Locale } from "@/i18n/config";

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
  /** Exactly what the video shows — in Russian, the language of the videos. */
  transcript: string[];
  live: DemoLink;
}

const agent = externalProjects.ru.find((p) => p.title === "AI_Agent_Artik");

// The video texts themselves (Russian, as on screen).
const TRANSCRIPTS: Record<DemoId, string[]> = {
  "excel-agent": [
    "Пользователь: Подготовь заказ поставщику по остаткам.",
    "Агент: Читаю файл остатки_тест.xlsx, лист «Остатки»… Прочитал: 9 позиций.",
    "Агент: Нашёл 5 позиций ниже минимума. Считаю заказ по правилу из настроек: продажи за 30 дней минус остаток.",
    "В таблице подсвечены строки TS-101, TS-205, TS-318, TS-415, TS-520; в колонке «К заказу» появляются 34, 26, 38, 15 и 47 шт.",
    "Открывается лист «Заказ»: пять позиций и итог — 160 шт.",
    "Агент: Готово: заказ на 5 позиций, всего 160 шт. Исходный файл не изменён — результат сохранён отдельно. (файл заказ_поставщику.xlsx, пользователь нажимает «Скачать»)",
  ],
  "telegram-bot": [
    "Пользователь отправляет файл остатки_тест.xlsx (38 КБ).",
    "Бот: Файл получен: 1 лист, 214 строк. Что сделать? Кнопки: «Заказ поставщику», «Что не продалось», «Перенос между магазинами».",
    "Пользователь нажимает «Что не продалось».",
    "Бот: Не продалось за 30 дней: 7 позиций, 46 шт. Подготовить перенос на точки, где этот товар продаётся? Кнопки: «Да, подготовить перенос», «Только отчёт».",
    "Пользователь нажимает «Да, подготовить перенос».",
    "Бот отправляет файл перемещение_тест.xlsx (7 строк, 12 КБ): «Готово: план перемещения. Исходный файл не изменён.» Справа показан его фрагмент: маршруты Т1 → Т3, Т1 → Т5, Т2 → Т3, Т4 → Т1 и итог — 46 шт.",
  ],
  "ai-assistant": assistant.turns.flatMap((turn) => [
    `Посетитель: ${turn.question}`,
    `Ассистент: ${turn.answer.replace(/\n{2,}/g, " ").trim()}`,
  ]),
};

type VideoText = Omit<DemoVideo, "id" | "seconds" | "transcript" | "live" | "label"> & { live: string };

interface DemoText {
  scenario: string;
  intro: { lead: string; note: string };
  /** Shown above each transcript on pages whose language is not Russian. */
  transcriptLanguage: string | null;
  page: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    important: string;
    unsupported: string;
    noSound: string;
    seconds: (s: number) => string;
    videoLabel: (title: string, length: string) => string;
    shows: string;
    transcript: string;
    order: string;
    estimate: string;
    skills: string;
  };
  botLive: (handle: string) => string;
  videos: Record<DemoId, VideoText>;
}

const TEXT: Record<Locale, DemoText> = {
  ru: {
    scenario: "Сценарий на тестовых данных",
    intro: {
      lead: "Три коротких ролика без звука: Excel-агент, Telegram-бот и AI-ассистент. У каждого — текстовая версия сценария под видео.",
      note: "Это сценарии на вымышленных тестовых данных, собранные по возможностям проектов из портфолио, — не записи работы систем клиентов и не отчёт о результатах. Реальные проекты — на GitHub, а ассистента из третьего ролика можно спросить прямо здесь, на сайте.",
    },
    transcriptLanguage: null,
    page: {
      metaTitle: "Демонстрация",
      metaDescription:
        "Три коротких ролика: Excel-агент, Telegram-бот и AI-ассистент. Сценарии на тестовых данных, не записи работы систем клиентов.",
      eyebrow: "ДЕМОНСТРАЦИЯ",
      title: "Как это работает",
      important: "Важно.",
      unsupported: "Ваш браузер не воспроизводит видео. Текстовая версия сценария — под роликом.",
      noSound: "без звука",
      seconds: (s) => `${String(s).replace(".", ",")} с`,
      videoLabel: (title, length) => `Ролик «${title}», ${length}, без звука`,
      shows: "Что показано в ролике",
      transcript: "Текстовая версия сценария",
      order: "Заказать разработку",
      estimate: "Рассчитать стоимость ↗",
      skills: "Навыки и где они применены ↗",
    },
    botLive: (handle) => `Бот ${handle} в Telegram ↗`,
    videos: {
      "excel-agent": {
        title: "Excel-агент",
        summary:
          "Агент читает таблицу остатков, находит позиции ниже минимума, считает заказ поставщику и отдаёт его отдельным файлом. Исходная книга не меняется.",
        shows: [
          "Задача формулируется обычной фразой, без команд",
          "Позиции ниже минимума подсвечиваются, количество считается по правилу из настроек",
          "Результат — новая книга с итогом; исходный файл остаётся нетронутым",
        ],
        disclosure:
          "Сценарий по документации AI_Agent_Artik (заказ поставщику по остаткам, правила в config.yaml, результат — новая книга). Товары и числа вымышлены.",
        live: "Подробнее об AI Agent Artik ↗",
      },
      "telegram-bot": {
        title: "Telegram-бот",
        summary:
          "Пользователь присылает боту файл Excel, выбирает действие кнопкой, подтверждает перенос — и получает готовый план перемещения документом.",
        shows: [
          "Бот принимает файл Excel прямо в чате",
          "Действия предлагаются кнопками, ответ приходит следом",
          "Готовый .xlsx отправляется документом, исходный файл не меняется",
        ],
        disclosure:
          "Сценарий по документации AI_Agent_Artik (приём Excel-файлов в Telegram, кнопки, «что не продалось», перенос между магазинами, ответ .xlsx-документом). Название бота, магазины и числа вымышлены.",
        live: "Подробнее об AI Agent Artik ↗",
      },
      "ai-assistant": {
        title: "AI-ассистент",
        summary:
          "Чат-ассистент этого сайта отвечает на три вопроса: чем занимается разработчик, сколько стоит бот и настраивает ли он серверы. Ответы записаны с работающего чата.",
        shows: [
          "Ответы строятся по тому же тексту, что показан на страницах сайта",
          "Цену ассистент не придумывает, а отправляет к форме заявки и расчёту стоимости",
          "О серверных навыках он говорит честно: публичного кода, который их подтверждает, почти нет",
        ],
        disclosure: `Ответы реальной модели (${assistant.model}), записанные с работающего чата этого сайта ${assistant.capturedAt}; ролик проигрывает их без правок. Вопросы заданы специально для записи.`,
        live: "Открыть чат на этом сайте",
      },
    },
  },
  uk: {
    scenario: "Сценарій на тестових даних",
    intro: {
      lead: "Три короткі ролики без звуку: Excel-агент, Telegram-бот і AI-асистент. У кожного — текстова версія сценарію під відео.",
      note: "Це сценарії на вигаданих тестових даних, зібрані за можливостями проєктів із портфоліо, — не записи роботи систем клієнтів і не звіт про результати. Реальні проєкти — на GitHub, а асистента з третього ролика можна запитати просто тут, на сайті.",
    },
    transcriptLanguage: "Ролики записано російською, тому їхня текстова версія теж російською — дослівно те, що на екрані.",
    page: {
      metaTitle: "Демонстрація",
      metaDescription:
        "Три короткі ролики: Excel-агент, Telegram-бот і AI-асистент. Сценарії на тестових даних, не записи роботи систем клієнтів.",
      eyebrow: "ДЕМОНСТРАЦІЯ",
      title: "Як це працює",
      important: "Важливо.",
      unsupported: "Ваш браузер не відтворює відео. Текстова версія сценарію — під роликом.",
      noSound: "без звуку",
      seconds: (s) => `${String(s).replace(".", ",")} с`,
      videoLabel: (title, length) => `Ролик «${title}», ${length}, без звуку`,
      shows: "Що показано в ролику",
      transcript: "Текстова версія сценарію",
      order: "Замовити розробку",
      estimate: "Розрахувати вартість ↗",
      skills: "Навички та де їх застосовано ↗",
    },
    botLive: (handle) => `Бот ${handle} у Telegram ↗`,
    videos: {
      "excel-agent": {
        title: "Excel-агент",
        summary:
          "Агент читає таблицю залишків, знаходить позиції нижче мінімуму, рахує замовлення постачальнику й віддає його окремим файлом. Вихідна книга не змінюється.",
        shows: [
          "Задачу сформульовано звичайною фразою, без команд",
          "Позиції нижче мінімуму підсвічуються, кількість рахується за правилом із налаштувань",
          "Результат — нова книга з підсумком; вихідний файл лишається недоторканим",
        ],
        disclosure:
          "Сценарій за документацією AI_Agent_Artik (замовлення постачальнику за залишками, правила в config.yaml, результат — нова книга). Товари й числа вигадані.",
        live: "Докладніше про AI Agent Artik ↗",
      },
      "telegram-bot": {
        title: "Telegram-бот",
        summary:
          "Користувач надсилає боту файл Excel, обирає дію кнопкою, підтверджує перенесення — і отримує готовий план переміщення документом.",
        shows: [
          "Бот приймає файл Excel просто в чаті",
          "Дії пропонуються кнопками, відповідь надходить одразу",
          "Готовий .xlsx надсилається документом, вихідний файл не змінюється",
        ],
        disclosure:
          "Сценарій за документацією AI_Agent_Artik (прийом Excel-файлів у Telegram, кнопки, «що не продалося», перенесення між магазинами, відповідь .xlsx-документом). Назва бота, магазини й числа вигадані.",
        live: "Докладніше про AI Agent Artik ↗",
      },
      "ai-assistant": {
        title: "AI-асистент",
        summary:
          "Чат-асистент цього сайту відповідає на три запитання: чим займається розробник, скільки коштує бот і чи налаштовує він сервери. Відповіді записано з робочого чату.",
        shows: [
          "Відповіді будуються за тим самим текстом, що показаний на сторінках сайту",
          "Ціну асистент не вигадує, а відсилає до форми заявки й розрахунку вартості",
          "Про серверні навички він говорить чесно: публічного коду, що їх підтверджує, майже немає",
        ],
        disclosure: `Відповіді реальної моделі (${assistant.model}), записані з робочого чату цього сайту ${assistant.capturedAt}; ролик відтворює їх без правок. Запитання поставлено спеціально для запису.`,
        live: "Відкрити чат на цьому сайті",
      },
    },
  },
  en: {
    scenario: "Scenario on test data",
    intro: {
      lead: "Three short silent videos: an Excel agent, a Telegram bot and an AI assistant. Each has a text version of the scenario below the video.",
      note: "These are scenarios on invented test data, built from what the portfolio projects can do — not recordings of clients’ systems and not a report of results. The real projects are on GitHub, and you can ask the assistant from the third video right here on the site.",
    },
    transcriptLanguage: "The videos are in Russian, so their text version is in Russian too — word for word what is on screen.",
    page: {
      metaTitle: "Demo",
      metaDescription:
        "Three short videos: an Excel agent, a Telegram bot and an AI assistant. Scenarios on test data, not recordings of clients’ systems.",
      eyebrow: "DEMO",
      title: "How it works",
      important: "Important.",
      unsupported: "Your browser cannot play the video. The text version of the scenario is below it.",
      noSound: "no sound",
      seconds: (s) => `${s} s`,
      videoLabel: (title, length) => `Video “${title}”, ${length}, no sound`,
      shows: "What the video shows",
      transcript: "Text version of the scenario (in Russian)",
      order: "Order development",
      estimate: "Estimate the cost ↗",
      skills: "Skills and where they are used ↗",
    },
    botLive: (handle) => `The ${handle} bot in Telegram ↗`,
    videos: {
      "excel-agent": {
        title: "Excel agent",
        summary:
          "The agent reads a stock table, finds items below the minimum, works out a supplier order and returns it as a separate file. The original workbook does not change.",
        shows: [
          "The task is given as an ordinary phrase, not a command",
          "Items below the minimum are highlighted, the quantity follows the rule in the settings",
          "The result is a new workbook with a total; the original file stays untouched",
        ],
        disclosure:
          "A scenario based on the AI_Agent_Artik documentation (a supplier order from stock levels, rules in config.yaml, the result as a new workbook). The goods and numbers are invented.",
        live: "More about AI Agent Artik ↗",
      },
      "telegram-bot": {
        title: "Telegram bot",
        summary:
          "A user sends the bot an Excel file, picks an action with a button, confirms the transfer — and gets a ready transfer plan as a document.",
        shows: [
          "The bot accepts an Excel file right in the chat",
          "Actions are offered as buttons, the answer follows",
          "The finished .xlsx is sent as a document, the original file does not change",
        ],
        disclosure:
          "A scenario based on the AI_Agent_Artik documentation (Excel files in Telegram, buttons, “what didn’t sell”, transfers between shops, an .xlsx document in reply). The bot name, shops and numbers are invented.",
        live: "More about AI Agent Artik ↗",
      },
      "ai-assistant": {
        title: "AI assistant",
        summary:
          "This site’s chat assistant answers three questions: what the developer does, how much a bot costs and whether he sets up servers. The answers were recorded from the working chat.",
        shows: [
          "The answers come from the same text the site’s pages show",
          "The assistant does not invent a price — it points to the order form and the cost estimate",
          "It is honest about server skills: there is almost no public code that proves them",
        ],
        disclosure: `Answers of the real model (${assistant.model}), recorded from this site’s working chat on ${assistant.capturedAt}; the video replays them unedited. The questions were asked for the recording.`,
        live: "Open the chat on this site",
      },
    },
  },
};

const ORDER: DemoId[] = ["excel-agent", "telegram-bot", "ai-assistant"];

export function getDemo(locale: Locale) {
  const t = TEXT[locale];
  const live: Record<DemoId, DemoLink> = {
    "excel-agent": { label: t.videos["excel-agent"].live, href: agent?.url },
    "telegram-bot": agent?.telegram
      ? { label: t.botLive(agent.telegram.handle), href: agent.telegram.url }
      : { label: t.videos["telegram-bot"].live, href: agent?.url },
    "ai-assistant": { label: t.videos["ai-assistant"].live, openChat: true },
  };
  const videos: DemoVideo[] = ORDER.map((id) => {
    const { live: _label, ...text } = t.videos[id];
    void _label;
    return {
      id,
      ...text,
      label: t.scenario,
      seconds: manifest[id].seconds,
      transcript: TRANSCRIPTS[id],
      live: live[id],
    };
  });
  return { intro: t.intro, page: t.page, transcriptLanguage: t.transcriptLanguage, videos };
}

/** The Russian texts (used by the demo video generator's checks and tests). */
export const demoIntro = TEXT.ru.intro;
export const demoVideos: DemoVideo[] = getDemo("ru").videos;
