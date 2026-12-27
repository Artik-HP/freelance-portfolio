import type { Locale } from "@/i18n/config";

// Content for /skills — "навыки в деле". Instead of repeating the technology
// list (that lives in the resume), every skill here points to where it was
// actually applied: a concrete task in one of the real repositories or in
// this site's own code.
//
// Sources, checked 2026-09-27: the README and package.json of each public
// repository on github.com/Artik-HP, plus this repository itself. Nothing
// below goes beyond what those files state — no levels, no percentages.
// When a project changes, update its evidence here.
//
// 2026-10-14: a fifth source, "practice", was added for skills the owner states
// but no public repository proves — server administration, tunnels, OVHcloud.
// They are shown with an explicit "заявлено владельцем" line instead of a link
// to code, next to any repository-backed lines found for the same skill
// (deploy/ of AI_Agent_Artik, the PulseDesk README and docs/progress.md of this
// site, all re-read that day).
//
// 2026-12-14: every text is written in three languages side by side
// (T = { ru, uk, en }) so a translation cannot drift away from the original
// fact; getSkillContent(locale) picks one language.

type T = Record<Locale, string>;

export type ProjectId = "site" | "agent" | "aibot" | "botapi" | "storeflow" | "ringshift" | "rehearsal" | "practice";

type SkillProject = { title: string; short: string; url: string; stack: string; packages: string[] };

const projects: Record<ProjectId, Omit<SkillProject, "title" | "short" | "stack"> & { title: T; short: T; stack: T }> = {
  site: {
    title: { ru: "Этот сайт", uk: "Цей сайт", en: "This website" },
    short: { ru: "Сайт", uk: "Сайт", en: "Site" },
    url: "/projects#orfexa",
    stack: { ru: "Next.js · React · TypeScript", uk: "Next.js · React · TypeScript", en: "Next.js · React · TypeScript" },
    packages: ["next 16", "react 19", "typescript", "tailwindcss 4", "@playwright/test", "eslint", "@vercel/analytics"],
  },
  agent: {
    title: { ru: "AI_Agent_Artik", uk: "AI_Agent_Artik", en: "AI_Agent_Artik" },
    short: { ru: "AI_Agent", uk: "AI_Agent", en: "AI_Agent" },
    url: "/projects#ai-agent-artik",
    stack: { ru: "Node.js · Telegraf · PostgreSQL", uk: "Node.js · Telegraf · PostgreSQL", en: "Node.js · Telegraf · PostgreSQL" },
    packages: ["telegraf", "express", "pg", "exceljs", "xlsx", "yaml", "cheerio", "dotenv", "eslint", "nodemon"],
  },
  aibot: {
    title: { ru: "Искра для идей", uk: "Іскра для ідей", en: "Iskra for Ideas" },
    short: { ru: "Искра", uk: "Іскра", en: "Iskra" },
    url: "https://github.com/Artik-HP/Spark-for-ideas-Bot",
    stack: { ru: "Node.js · Telegram · OpenRouter", uk: "Node.js · Telegram · OpenRouter", en: "Node.js · Telegram · OpenRouter" },
    packages: ["node-telegram-bot-api", "telegram (GramJS)", "express 5", "axios", "@neondatabase/serverless", "@vercel/speed-insights", "dotenv"],
  },
  botapi: {
    title: { ru: "PulseDesk", uk: "PulseDesk", en: "PulseDesk" },
    short: { ru: "PulseDesk", uk: "PulseDesk", en: "PulseDesk" },
    url: "https://github.com/Artik-HP/PulseDesk_API_BOT",
    stack: { ru: "Node.js · SQLite · Telegram Bot API", uk: "Node.js · SQLite · Telegram Bot API", en: "Node.js · SQLite · Telegram Bot API" },
    packages: [],
  },
  storeflow: {
    title: { ru: "StoreFlow", uk: "StoreFlow", en: "StoreFlow" },
    short: { ru: "StoreFlow", uk: "StoreFlow", en: "StoreFlow" },
    url: "/projects#storeflow",
    stack: { ru: "Electron · TypeScript · React · SQLite", uk: "Electron · TypeScript · React · SQLite", en: "Electron · TypeScript · React · SQLite" },
    packages: ["electron", "exceljs", "xlsx", "electron-builder"],
  },
  ringshift: {
    title: { ru: "RingShift", uk: "RingShift", en: "RingShift" },
    short: { ru: "RingShift", uk: "RingShift", en: "RingShift" },
    url: "/projects#ringshift",
    stack: { ru: "Java · Android SDK · AndroidX", uk: "Java · Android SDK · AndroidX", en: "Java · Android SDK · AndroidX" },
    packages: ["AndroidX AppCompat", "Material Components", "Robolectric"],
  },
  rehearsal: {
    title: { ru: "Репетиция", uk: "Репетиція", en: "Rehearsal" },
    short: { ru: "Репетиция", uk: "Репетиція", en: "Rehearsal" },
    url: "/projects#rehearsal",
    stack: { ru: "TypeScript · React · Capacitor", uk: "TypeScript · React · Capacitor", en: "TypeScript · React · Capacitor" },
    packages: ["@capacitor/android", "react", "vite"],
  },
  // Not a repository: no link, no package list. See the note at the top.
  practice: {
    title: { ru: "Практика без кода", uk: "Практика без коду", en: "Practice without code" },
    short: { ru: "Практика", uk: "Практика", en: "Practice" },
    url: "",
    stack: {
      ru: "VPS · туннели · DNS · Cloudflare · OVHcloud",
      uk: "VPS · тунелі · DNS · Cloudflare · OVHcloud",
      en: "VPS · tunnels · DNS · Cloudflare · OVHcloud",
    },
    packages: [],
  },
};

export const projectOrder: ProjectId[] = ["site", "storeflow", "ringshift", "rehearsal", "agent", "aibot", "botapi", "practice"];

export type SkillArea = "apps" | "frontend" | "backend" | "telegram" | "ai" | "data" | "deploy" | "quality";

const areas: { id: SkillArea; title: T }[] = [
  { id: "apps", title: { ru: "Windows и Android", uk: "Windows і Android", en: "Windows and Android" } },
  { id: "frontend", title: { ru: "Frontend", uk: "Frontend", en: "Frontend" } },
  { id: "backend", title: { ru: "Backend и API", uk: "Backend і API", en: "Backend and API" } },
  { id: "telegram", title: { ru: "Telegram", uk: "Telegram", en: "Telegram" } },
  { id: "ai", title: { ru: "AI и LLM", uk: "AI і LLM", en: "AI and LLM" } },
  { id: "data", title: { ru: "Данные", uk: "Дані", en: "Data" } },
  { id: "deploy", title: { ru: "Деплой и серверы", uk: "Деплой і сервери", en: "Deployment and servers" } },
  { id: "quality", title: { ru: "Качество", uk: "Якість", en: "Quality" } },
];

export interface SkillEvidence {
  project: ProjectId;
  text: string;
  /** Optional page on this site where it can be seen. */
  page?: string;
}

export interface SkillItem {
  title: string;
  area: SkillArea;
  evidence: SkillEvidence[];
}

type Item = { title: T; area: SkillArea; evidence: { project: ProjectId; text: T; page?: string }[] };

const items: Item[] = [
  {
    title: { ru: "Electron и установщики Windows", uk: "Electron та інсталятори Windows", en: "Electron and Windows installers" },
    area: "apps",
    evidence: [
      {
        project: "storeflow",
        text: {
          ru: "Складской инструмент с локальной базой, установщиком NSIS и отдельной переносимой сборкой.",
          uk: "Складський інструмент із локальною базою, інсталятором NSIS та окремою портативною збіркою.",
          en: "An inventory tool with a local database, an NSIS installer and a separate portable build.",
        },
      },
    ],
  },
  {
    title: { ru: "Java, AndroidX и Android SDK", uk: "Java, AndroidX і Android SDK", en: "Java, AndroidX and Android SDK" },
    area: "apps",
    evidence: [
      {
        project: "ringshift",
        text: {
          ru: "Мобильный интерфейс очереди, работа с файлами мелодий и системным API рингтонов.",
          uk: "Мобільний інтерфейс черги, робота з файлами мелодій і системним API рингтонів.",
          en: "A mobile queue interface, working with ringtone files and the system ringtone API.",
        },
      },
    ],
  },
  {
    title: { ru: "React и Capacitor для Android", uk: "React і Capacitor для Android", en: "React and Capacitor for Android" },
    area: "apps",
    evidence: [
      {
        project: "rehearsal",
        text: {
          ru: "Автономный тренажёр диалогов с каталогом сценариев и облачным режимом по согласию.",
          uk: "Автономний тренажер діалогів із каталогом сценаріїв і хмарним режимом за згодою.",
          en: "An offline dialogue trainer with a scenario catalog and a cloud mode used only with consent.",
        },
      },
    ],
  },
  {
    title: { ru: "Инвентаризация через Excel", uk: "Інвентаризація через Excel", en: "Stocktaking through Excel" },
    area: "data",
    evidence: [
      {
        project: "storeflow",
        text: {
          ru: "Экспорт листа физического подсчёта в XLSX, импорт результатов и сверка перед проведением.",
          uk: "Експорт аркуша фізичного підрахунку в XLSX, імпорт результатів і звірка перед проведенням.",
          en: "Exporting the physical count sheet to XLSX, importing the results and reconciling before posting.",
        },
      },
    ],
  },
  {
    title: { ru: "Работа с локальными данными", uk: "Робота з локальними даними", en: "Working with local data" },
    area: "data",
    evidence: [
      {
        project: "storeflow",
        text: {
          ru: "SQLite для учёта, демонстрационная база и резервное копирование.",
          uk: "SQLite для обліку, демонстраційна база й резервне копіювання.",
          en: "SQLite for record keeping, a demo database and backups.",
        },
      },
      {
        project: "ringshift",
        text: {
          ru: "SharedPreferences для очереди мелодий, истории и состояния ротации.",
          uk: "SharedPreferences для черги мелодій, історії та стану ротації.",
          en: "SharedPreferences for the ringtone queue, history and rotation state.",
        },
      },
    ],
  },
  // Frontend
  {
    title: { ru: "Next.js App Router и React", uk: "Next.js App Router і React", en: "Next.js App Router and React" },
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Страницы проектов и резюме на серверных компонентах; поиск по сайту и чат работают в клиентских компонентах.",
          uk: "Сторінки проєктів і резюме на серверних компонентах; пошук по сайту й чат працюють у клієнтських компонентах.",
          en: "Project and resume pages are server components; site search and the chat run in client components.",
        },
      },
    ],
  },
  {
    title: { ru: "TypeScript", uk: "TypeScript", en: "TypeScript" },
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Весь код сайта типизирован; общие типы сообщений чата используются и в браузере, и на сервере.",
          uk: "Увесь код сайту типізований; спільні типи повідомлень чату використовуються і в браузері, і на сервері.",
          en: "All of the site’s code is typed; shared chat message types are used both in the browser and on the server.",
        },
        page: "/code",
      },
    ],
  },
  {
    title: { ru: "CSS: адаптивность, анимации, печать", uk: "CSS: адаптивність, анімації, друк", en: "CSS: responsiveness, animation, print" },
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Раскладка проверяется на 375, 768 и 1440 px; анимации отключаются при «уменьшить движение»; резюме печатается в A4.",
          uk: "Розкладка перевіряється на 375, 768 і 1440 px; анімації вимикаються за «зменшити рух»; резюме друкується в A4.",
          en: "The layout is checked at 375, 768 and 1440 px; animations turn off with “reduce motion”; the resume prints on A4.",
        },
        page: "/resume",
      },
    ],
  },
  {
    title: { ru: "Интерфейс без фреймворков", uk: "Інтерфейс без фреймворків", en: "Framework-free interface" },
    area: "frontend",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Веб-интерфейс агента — чистые HTML, CSS и JavaScript, отдаются Express-сервером.",
          uk: "Веб-інтерфейс агента — чисті HTML, CSS і JavaScript, які віддає Express-сервер.",
          en: "The agent’s web interface is plain HTML, CSS and JavaScript served by an Express server.",
        },
      },
    ],
  },
  {
    title: { ru: "Интерактивные UI-эффекты", uk: "Інтерактивні UI-ефекти", en: "Interactive UI effects" },
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Магнитные кнопки, 3D-наклон карточек, свечение за курсором — позиция пишется в DOM через requestAnimationFrame, без лишних ре-рендеров.",
          uk: "Магнітні кнопки, 3D-нахил карток, світіння за курсором — позиція записується в DOM через requestAnimationFrame, без зайвих ре-рендерів.",
          en: "Magnetic buttons, 3D card tilt, a cursor glow — the position is written to the DOM with requestAnimationFrame, without extra re-renders.",
        },
        page: "/playground",
      },
    ],
  },

  // Backend & API
  {
    title: { ru: "Node.js и Express", uk: "Node.js і Express", en: "Node.js and Express" },
    area: "backend",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Express-сервер веб-интерфейса и health-check для хостинга.",
          uk: "Express-сервер веб-інтерфейсу та health-check для хостингу.",
          en: "An Express server for the web interface and a health check for hosting.",
        },
      },
      {
        project: "aibot",
        text: {
          ru: "Express 5 как веб-сервер для проверки состояния бота.",
          uk: "Express 5 як вебсервер для перевірки стану бота.",
          en: "Express 5 as a web server for checking the bot’s status.",
        },
      },
    ],
  },
  {
    title: { ru: "HTTP API и локальная панель", uk: "HTTP API й локальна панель", en: "HTTP API and a local dashboard" },
    area: "backend",
    evidence: [
      {
        project: "botapi",
        text: {
          ru: "Локальная панель показывает состояние проверок, инциденты и очередь доставки; /health сообщает готовность фонового процесса.",
          uk: "Локальна панель показує стан перевірок, інциденти й чергу доставки; /health повідомляє готовність фонового процесу.",
          en: "A local dashboard shows check status, incidents and the delivery queue; /health reports whether the background process is ready.",
        },
      },
    ],
  },
  {
    title: { ru: "Защита панели и API-ключом", uk: "Захист панелі та API ключем", en: "Protecting the dashboard and API with a key" },
    area: "backend",
    evidence: [
      {
        project: "botapi",
        text: {
          ru: "Рабочие API и данные панели доступны только с PULSE_ADMIN_API_KEY; ключ не записывается в URL или localStorage.",
          uk: "Робочі API й дані панелі доступні лише з PULSE_ADMIN_API_KEY; ключ не записується в URL чи localStorage.",
          en: "The working APIs and dashboard data require PULSE_ADMIN_API_KEY; the key is never written to a URL or localStorage.",
        },
      },
    ],
  },
  {
    title: { ru: "Серверный прокси к внешнему API", uk: "Серверний проксі до зовнішнього API", en: "Server proxy to an external API" },
    area: "backend",
    evidence: [
      {
        project: "site",
        text: {
          ru: "/api/chat: без хранения переписки, проверка входных данных, таймаут 20 секунд, понятные ошибки при перегрузке и сбоях провайдера.",
          uk: "/api/chat: без зберігання листування, перевірка вхідних даних, таймаут 20 секунд, зрозумілі помилки за перевантаження й збоїв провайдера.",
          en: "/api/chat: no conversation storage, input validation, a 20-second timeout, clear errors when the provider is overloaded or fails.",
        },
        page: "/code",
      },
    ],
  },
  // Telegram
  {
    title: { ru: "Telegram Bot API", uk: "Telegram Bot API", en: "Telegram Bot API" },
    area: "telegram",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Бот на Telegraf: текст, голосовые и аудиосообщения.",
          uk: "Бот на Telegraf: текст, голосові й аудіоповідомлення.",
          en: "A Telegraf bot: text, voice and audio messages.",
        },
      },
      {
        project: "aibot",
        text: {
          ru: "Бот на node-telegram-bot-api с командами и обработкой голоса.",
          uk: "Бот на node-telegram-bot-api з командами й обробкою голосу.",
          en: "A node-telegram-bot-api bot with commands and voice handling.",
        },
      },
      {
        project: "botapi",
        text: {
          ru: "Команды, подписки, уведомления об инцидентах и inline-подтверждение «Беру в работу» для разрешённых личных чатов.",
          uk: "Команди, підписки, сповіщення про інциденти й inline-підтвердження «Беру в роботу» для дозволених особистих чатів.",
          en: "Commands, subscriptions, incident notifications and an inline “I’m on it” confirmation for allowed private chats.",
        },
      },
    ],
  },
  {
    title: { ru: "Polling и webhook", uk: "Polling і webhook", en: "Polling and webhook" },
    area: "telegram",
    evidence: [
      {
        project: "botapi",
        text: {
          ru: "Режим выбирается конфигурацией: polling или webhook на /telegram/webhook с отдельным секретом; update сохраняется до ответа HTTP 200.",
          uk: "Режим вибирається конфігурацією: polling або webhook на /telegram/webhook з окремим секретом; update зберігається до відповіді HTTP 200.",
          en: "The mode is chosen in the config: polling or a webhook at /telegram/webhook with its own secret; the update is saved before replying HTTP 200.",
        },
      },
    ],
  },
  {
    title: { ru: "Userbot на пользовательском аккаунте", uk: "Userbot на користувацькому акаунті", en: "A userbot on a personal account" },
    area: "telegram",
    evidence: [
      {
        project: "aibot",
        text: {
          ru: "Вход в личный Telegram-аккаунт через библиотеку telegram (GramJS) и строковую сессию.",
          uk: "Вхід в особистий Telegram-акаунт через бібліотеку telegram (GramJS) і рядкову сесію.",
          en: "Signing in to a personal Telegram account through the telegram (GramJS) library and a string session.",
        },
      },
    ],
  },
  {
    title: { ru: "Inline-кнопки и подтверждение действий", uk: "Inline-кнопки й підтвердження дій", en: "Inline buttons and action confirmation" },
    area: "telegram",
    evidence: [
      {
        project: "aibot",
        text: {
          ru: "Ассистент готовит черновик ответа, а владелец решает кнопками «Отправить», «Редрафт» или «Отклонить».",
          uk: "Асистент готує чернетку відповіді, а власник вирішує кнопками «Надіслати», «Редрафт» чи «Відхилити».",
          en: "The assistant drafts a reply, and the owner decides with the “Send”, “Redraft” or “Reject” buttons.",
        },
      },
    ],
  },

  // AI & LLM
  {
    title: { ru: "Интеграция LLM через OpenRouter", uk: "Інтеграція LLM через OpenRouter", en: "LLM integration via OpenRouter" },
    area: "ai",
    evidence: [
      {
        project: "aibot",
        text: {
          ru: "Ответы бота через OpenRouter, модель задаётся в .env.",
          uk: "Відповіді бота через OpenRouter, модель задається в .env.",
          en: "The bot answers through OpenRouter; the model is set in .env.",
        },
      },
      {
        project: "botapi",
        text: {
          ru: "AI разбирает инциденты, проверяет смысл публичной страницы, отвечает по данным мониторинга и составляет отчёты; вызовы идут через OpenRouter.",
          uk: "AI розбирає інциденти, перевіряє зміст публічної сторінки, відповідає за даними моніторингу й складає звіти; виклики йдуть через OpenRouter.",
          en: "AI analyzes incidents, checks what a public page says, answers from monitoring data and writes reports; calls go through OpenRouter.",
        },
      },
      {
        project: "site",
        text: {
          ru: "Чат в углу экрана — модель DeepSeek через OpenRouter.",
          uk: "Чат у кутку екрана — модель DeepSeek через OpenRouter.",
          en: "The chat in the corner of the screen is the DeepSeek model via OpenRouter.",
        },
        page: "/ai-lab",
      },
    ],
  },
  {
    title: { ru: "Распознавание речи", uk: "Розпізнавання мовлення", en: "Speech recognition" },
    area: "ai",
    evidence: [
      {
        project: "aibot",
        text: {
          ru: "Голосовые сообщения распознаются моделью Whisper через OpenRouter, с ограничением размера аудио.",
          uk: "Голосові повідомлення розпізнає модель Whisper через OpenRouter, з обмеженням розміру аудіо.",
          en: "Voice messages are transcribed by the Whisper model via OpenRouter, with an audio size limit.",
        },
      },
    ],
  },
  {
    title: { ru: "AI-агент с ролями и инструментами", uk: "AI-агент із ролями й інструментами", en: "An AI agent with roles and tools" },
    area: "ai",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Роли default, coder и architect; инструменты: веб-поиск, погода, YouTube, новости, чтение веб-страниц, генерация картинок, анализ кода проекта.",
          uk: "Ролі default, coder і architect; інструменти: вебпошук, погода, YouTube, новини, читання вебсторінок, генерація зображень, аналіз коду проєкту.",
          en: "Roles default, coder and architect; tools: web search, weather, YouTube, news, reading web pages, image generation, project code analysis.",
        },
      },
    ],
  },
  {
    title: { ru: "Память агента", uk: "Пам’ять агента", en: "Agent memory" },
    area: "ai",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Долговременная память в PostgreSQL отдельно для каждого чата (запасной вариант — JSON-файл) и краткосрочный контекст до 100 сообщений.",
          uk: "Довготривала пам’ять у PostgreSQL окремо для кожного чату (запасний варіант — JSON-файл) і короткостроковий контекст до 100 повідомлень.",
          en: "Long-term memory in PostgreSQL per chat (with a JSON file as a fallback) and short-term context of up to 100 messages.",
        },
      },
    ],
  },
  {
    title: { ru: "Промпты и защита чата", uk: "Промпти й захист чату", en: "Prompts and chat safeguards" },
    area: "ai",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Инструкция чата собирается из текстов сайта, учитывает открытую страницу, ссылки в ответах — только из белого списка; найден и исправлен баг с пустыми ответами.",
          uk: "Інструкція чату збирається з текстів сайту, враховує відкриту сторінку, посилання у відповідях — лише з білого списку; знайдено й виправлено баг із порожніми відповідями.",
          en: "The chat’s instructions are built from the site’s texts and take the open page into account; links in replies come only from an allowlist; a bug with empty replies was found and fixed.",
        },
        page: "/code",
      },
    ],
  },

  // Data
  {
    title: { ru: "Автоматизация Excel и CSV", uk: "Автоматизація Excel і CSV", en: "Excel and CSV automation" },
    area: "data",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Заказ поставщику, перенос товара между магазинами по условиям, развозка неликвида, документы перемещения, отчёт «непроданное», правка ячеек и листов.",
          uk: "Замовлення постачальнику, перенесення товару між магазинами за умовами, розвезення неліквіду, документи переміщення, звіт «непродане», правка клітинок і аркушів.",
          en: "Supplier orders, moving goods between stores by rules, redistributing slow-moving stock, transfer documents, an “unsold” report, editing cells and sheets.",
        },
      },
    ],
  },
  {
    title: { ru: "PostgreSQL", uk: "PostgreSQL", en: "PostgreSQL" },
    area: "data",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Таблицы памяти и проектов через драйвер pg.",
          uk: "Таблиці пам’яті й проєктів через драйвер pg.",
          en: "Memory and project tables through the pg driver.",
        },
      },
      {
        project: "aibot",
        text: {
          ru: "Serverless Postgres от Neon в зависимостях проекта.",
          uk: "Serverless Postgres від Neon у залежностях проєкту.",
          en: "Neon’s serverless Postgres in the project dependencies.",
        },
      },
    ],
  },
  {
    title: { ru: "SQLite и надёжная доставка", uk: "SQLite і надійна доставка", en: "SQLite and reliable delivery" },
    area: "data",
    evidence: [
      {
        project: "botapi",
        text: {
          ru: "SQLite хранит проверки, измерения, инциденты, подписки и очередь уведомлений; outbox дедуплицирует события и повторяет неудачные отправки.",
          uk: "SQLite зберігає перевірки, вимірювання, інциденти, підписки й чергу сповіщень; outbox дедуплікує події та повторює невдалі надсилання.",
          en: "SQLite stores checks, measurements, incidents, subscriptions and the notification queue; an outbox deduplicates events and retries failed sends.",
        },
      },
    ],
  },
  {
    title: { ru: "Бизнес-правила в конфигурации", uk: "Бізнес-правила в конфігурації", en: "Business rules in configuration" },
    area: "data",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Пороги заказа, запас в днях, префиксы артикулов и точки продаж вынесены в config.yaml, а не зашиты в код.",
          uk: "Пороги замовлення, запас у днях, префікси артикулів і точки продажу винесено в config.yaml, а не зашито в код.",
          en: "Order thresholds, stock in days, SKU prefixes and sales points live in config.yaml rather than being hard-coded.",
        },
      },
    ],
  },

  // Deploy
  {
    title: { ru: "Работа 24/7: VPS и PM2", uk: "Робота 24/7: VPS і PM2", en: "Running 24/7: VPS and PM2" },
    area: "deploy",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Готовый PM2-конфиг для запуска бота на VPS: автозапуск при перезагрузке сервера и автоматический перезапуск при сбое.",
          uk: "Готовий PM2-конфіг для запуску бота на VPS: автозапуск після перезавантаження сервера й автоматичний перезапуск у разі збою.",
          en: "A ready PM2 config for running the bot on a VPS: autostart after a server reboot and automatic restart after a crash.",
        },
      },
    ],
  },
  {
    title: { ru: "Администрирование VPS-серверов", uk: "Адміністрування VPS-серверів", en: "VPS server administration" },
    area: "deploy",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Для переноса на отдельный Linux VPS подготовлены служба systemd, отдельный пользователь службы, права 600 на .env, перенос данных по SSH, конфиг nginx с HTTPS-сертификатом через certbot и порядок проверки после переноса (папка deploy/; в README оговорено, что это подготовка, а не отчёт о действующем развёртывании).",
          uk: "Для перенесення на окремий Linux VPS підготовлено службу systemd, окремого користувача служби, права 600 на .env, перенесення даних через SSH, конфіг nginx з HTTPS-сертифікатом через certbot і порядок перевірки після перенесення (тека deploy/; у README застережено, що це підготовка, а не звіт про чинне розгортання).",
          en: "For moving to a separate Linux VPS there is a systemd service, a dedicated service user, 600 permissions on .env, data transfer over SSH, an nginx config with an HTTPS certificate via certbot and a post-move checklist (the deploy/ folder; the README notes this is preparation, not a report of a live deployment).",
        },
      },
      {
        project: "practice",
        text: {
          ru: "Заявлено владельцем сайта: администрирование VPS-серверов. Кроме набора выше, публичного кода, который это показывает, нет.",
          uk: "Заявлено власником сайту: адміністрування VPS-серверів. Окрім набору вище, публічного коду, який це показує, немає.",
          en: "Stated by the site owner: VPS server administration. Apart from the set above, there is no public code showing it.",
        },
      },
    ],
  },
  {
    title: { ru: "Туннелирование", uk: "Тунелювання", en: "Tunneling" },
    area: "deploy",
    evidence: [
      {
        project: "practice",
        text: {
          ru: "Заявлено владельцем сайта: настройка туннелирования. Публичных конфигов, которые это подтверждают, нет.",
          uk: "Заявлено власником сайту: налаштування тунелювання. Публічних конфігів, які це підтверджують, немає.",
          en: "Stated by the site owner: setting up tunneling. There are no public configs confirming it.",
        },
      },
    ],
  },
  {
    title: { ru: "Поддомены и DNS-записи", uk: "Піддомени й DNS-записи", en: "Subdomains and DNS records" },
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: {
          ru: "У домена сайта записи CNAME для корня и поддомена www направлены на Vercel (docs/progress.md).",
          uk: "У домену сайту записи CNAME для кореня й піддомену www спрямовані на Vercel (docs/progress.md).",
          en: "The site’s domain has CNAME records for the root and the www subdomain pointing to Vercel (docs/progress.md).",
        },
      },
      {
        project: "agent",
        text: {
          ru: "Инструкция по DNS-записи A для домена на VPS и по открытию портов 80 и 443 (deploy/README.md).",
          uk: "Інструкція щодо DNS-запису A для домену на VPS і відкриття портів 80 та 443 (deploy/README.md).",
          en: "Instructions for an A record pointing a domain to the VPS and for opening ports 80 and 443 (deploy/README.md).",
        },
      },
      {
        project: "practice",
        text: {
          ru: "Заявлено владельцем сайта: создание поддоменов.",
          uk: "Заявлено власником сайту: створення піддоменів.",
          en: "Stated by the site owner: creating subdomains.",
        },
      },
    ],
  },
  {
    title: { ru: "Cloudflare", uk: "Cloudflare", en: "Cloudflare" },
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Домен сайта делегирован на нейм-серверы Cloudflare, DNS-записи для Vercel настроены в его панели (docs/progress.md).",
          uk: "Домен сайту делеговано на нейм-сервери Cloudflare, DNS-записи для Vercel налаштовано в його панелі (docs/progress.md).",
          en: "The site’s domain is delegated to Cloudflare name servers; DNS records for Vercel are set up in its dashboard (docs/progress.md).",
        },
      },
      {
        project: "practice",
        text: {
          ru: "Заявлено владельцем сайта: работа с Cloudflare.",
          uk: "Заявлено власником сайту: робота з Cloudflare.",
          en: "Stated by the site owner: working with Cloudflare.",
        },
      },
    ],
  },
  {
    title: { ru: "OVHcloud", uk: "OVHcloud", en: "OVHcloud" },
    area: "deploy",
    evidence: [
      {
        project: "practice",
        text: {
          ru: "Заявлено владельцем сайта: работа с OVHcloud. Публичных репозиториев, где это видно, нет.",
          uk: "Заявлено власником сайту: робота з OVHcloud. Публічних репозиторіїв, де це видно, немає.",
          en: "Stated by the site owner: working with OVHcloud. There are no public repositories showing it.",
        },
      },
    ],
  },
  {
    title: { ru: "Vercel", uk: "Vercel", en: "Vercel" },
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Аналитика Vercel подключается только на инфраструктуре Vercel, чтобы не давать 404 в других местах.",
          uk: "Аналітика Vercel підключається лише на інфраструктурі Vercel, щоб не давати 404 деінде.",
          en: "Vercel Analytics is loaded only on Vercel’s infrastructure so it does not produce 404s elsewhere.",
        },
      },
      {
        project: "aibot",
        text: {
          ru: "Vercel Speed Insights в зависимостях.",
          uk: "Vercel Speed Insights у залежностях.",
          en: "Vercel Speed Insights in the dependencies.",
        },
      },
    ],
  },
  {
    title: { ru: "Секреты и переменные окружения", uk: "Секрети й змінні оточення", en: "Secrets and environment variables" },
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Ключ OpenRouter живёт только на сервере и никогда не попадает в браузер.",
          uk: "Ключ OpenRouter живе лише на сервері й ніколи не потрапляє в браузер.",
          en: "The OpenRouter key lives only on the server and never reaches the browser.",
        },
      },
      {
        project: "agent",
        text: {
          ru: "Настройки и ключи — через .env (dotenv).",
          uk: "Налаштування й ключі — через .env (dotenv).",
          en: "Settings and keys come from .env (dotenv).",
        },
      },
      {
        project: "botapi",
        text: {
          ru: "Токен Telegram, ключ панели, секрет webhook и ключ OpenRouter вынесены в .env.pulsedesk; README отдельно запрещает публиковать этот файл и базы.",
          uk: "Токен Telegram, ключ панелі, секрет webhook і ключ OpenRouter винесено в .env.pulsedesk; README окремо забороняє публікувати цей файл і бази.",
          en: "The Telegram token, dashboard key, webhook secret and OpenRouter key live in .env.pulsedesk; the README explicitly forbids publishing that file and the databases.",
        },
      },
    ],
  },

  // Quality
  {
    title: { ru: "Автотесты Playwright", uk: "Автотести Playwright", en: "Playwright tests" },
    area: "quality",
    evidence: [
      {
        project: "site",
        text: {
          ru: "Каждая страница проверяется на трёх ширинах экрана: нет горизонтальной прокрутки и ошибок в консоли.",
          uk: "Кожна сторінка перевіряється на трьох ширинах екрана: немає горизонтального прокручування й помилок у консолі.",
          en: "Every page is checked at three screen widths: no horizontal scrolling and no console errors.",
        },
      },
    ],
  },
  {
    title: { ru: "Модульные тесты на Node.js", uk: "Модульні тести на Node.js", en: "Unit tests on Node.js" },
    area: "quality",
    evidence: [
      {
        project: "agent",
        text: {
          ru: "Тесты памяти, калькулятора, инструментов, режимов, Excel-сценариев, проектов и изоляции данных между чатами.",
          uk: "Тести пам’яті, калькулятора, інструментів, режимів, Excel-сценаріїв, проєктів та ізоляції даних між чатами.",
          en: "Tests for memory, the calculator, tools, modes, Excel scenarios, projects and data isolation between chats.",
        },
      },
      {
        project: "botapi",
        text: {
          ru: "27 сценариев проверяют инциденты, SQLite-очередь, повторы доставки, доступ, webhook, сетевые ограничения и локальную демонстрацию.",
          uk: "27 сценаріїв перевіряють інциденти, SQLite-чергу, повтори доставки, доступ, webhook, мережеві обмеження й локальну демонстрацію.",
          en: "27 scenarios test incidents, the SQLite queue, delivery retries, access, the webhook, network limits and the local demo.",
        },
      },
    ],
  },
  {
    title: { ru: "Линтер и проверка типов", uk: "Лінтер і перевірка типів", en: "Linter and type checking" },
    area: "quality",
    evidence: [
      {
        project: "site",
        text: {
          ru: "ESLint и проверка типов TypeScript после каждой заметной правки.",
          uk: "ESLint і перевірка типів TypeScript після кожної помітної правки.",
          en: "ESLint and TypeScript type checking after every notable change.",
        },
      },
      {
        project: "agent",
        text: {
          ru: "ESLint в devDependencies.",
          uk: "ESLint у devDependencies.",
          en: "ESLint in devDependencies.",
        },
      },
    ],
  },
];

export type SkillContent = {
  skillProjects: Record<ProjectId, SkillProject>;
  skillAreas: { id: SkillArea; title: string }[];
  skillItems: SkillItem[];
};

function build(locale: Locale): SkillContent {
  const skillProjects = {} as Record<ProjectId, SkillProject>;
  for (const id of projectOrder) {
    const p = projects[id];
    skillProjects[id] = { title: p.title[locale], short: p.short[locale], stack: p.stack[locale], url: p.url, packages: p.packages };
  }
  return {
    skillProjects,
    skillAreas: areas.map((a) => ({ id: a.id, title: a.title[locale] })),
    skillItems: items.map((i) => ({
      title: i.title[locale],
      area: i.area,
      evidence: i.evidence.map((e) => ({ project: e.project, text: e.text[locale], page: e.page })),
    })),
  };
}

const byLocale: Record<Locale, SkillContent> = { ru: build("ru"), uk: build("uk"), en: build("en") };

export function getSkillContent(locale: Locale): SkillContent {
  return byLocale[locale];
}
