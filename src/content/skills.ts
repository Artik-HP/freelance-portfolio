// Content for /skills — "навыки в деле". Instead of repeating the technology
// list (that lives in the resume and on /stack), every skill here points to
// where it was actually applied: a concrete task in one of the real
// repositories or in this site's own code.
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
// (deploy/ of AI_Agent_Artik, the Bot_API README and docs/progress.md of this
// site, all re-read that day).

export type ProjectId = "site" | "agent" | "aibot" | "botapi" | "practice";

export const skillProjects: Record<
  ProjectId,
  { title: string; short: string; url: string; stack: string; packages: string[] }
> = {
  site: {
    title: "Этот сайт",
    short: "Сайт",
    url: "https://github.com/Artik-HP/freelance-portfolio",
    stack: "Next.js · React · TypeScript",
    packages: [
      "next 16",
      "react 19",
      "typescript",
      "tailwindcss 4",
      "@playwright/test",
      "eslint",
      "@vercel/analytics",
    ],
  },
  agent: {
    title: "AI_Agent_Artik",
    short: "AI_Agent",
    url: "https://github.com/Artik-HP/AI_Agent_Artik",
    stack: "Node.js · Telegraf · PostgreSQL",
    packages: ["telegraf", "express", "pg", "exceljs", "xlsx", "yaml", "cheerio", "dotenv", "eslint", "nodemon"],
  },
  aibot: {
    title: "AI_BOT",
    short: "AI_BOT",
    url: "https://github.com/Artik-HP/AI_BOT",
    stack: "Node.js · Telegram · OpenRouter",
    packages: [
      "node-telegram-bot-api",
      "telegram (GramJS)",
      "express 5",
      "axios",
      "@neondatabase/serverless",
      "@vercel/speed-insights",
      "dotenv",
    ],
  },
  botapi: {
    title: "Bot_API",
    short: "Bot_API",
    url: "https://github.com/Artik-HP/Bot_API",
    stack: "Node.js · Express · Telegram Bot API",
    packages: ["express 5", "node-telegram-bot-api", "dotenv"],
  },
  // Not a repository: no link, no package list. See the note at the top.
  practice: {
    title: "Практика без кода",
    short: "Практика",
    url: "",
    stack: "VPS · туннели · DNS · Cloudflare · OVHcloud",
    packages: [],
  },
};

export const projectOrder: ProjectId[] = ["site", "agent", "aibot", "botapi", "practice"];

export type SkillArea = "frontend" | "backend" | "telegram" | "ai" | "data" | "deploy" | "quality";

export const skillAreas: { id: SkillArea; title: string }[] = [
  { id: "frontend", title: "Frontend" },
  { id: "backend", title: "Backend и API" },
  { id: "telegram", title: "Telegram" },
  { id: "ai", title: "AI и LLM" },
  { id: "data", title: "Данные" },
  { id: "deploy", title: "Деплой и серверы" },
  { id: "quality", title: "Качество" },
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

export const skillItems: SkillItem[] = [
  // Frontend
  {
    title: "Next.js App Router и React",
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: "16 страниц на серверных компонентах; интерактив (чат, поиск ⌘K, анимации) вынесен в отдельные клиентские компоненты.",
      },
    ],
  },
  {
    title: "TypeScript",
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: "Весь код сайта типизирован; общие типы сообщений чата используются и в браузере, и на сервере.",
        page: "/code",
      },
    ],
  },
  {
    title: "CSS: адаптивность, анимации, печать",
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: "Раскладка проверяется на 375, 768 и 1440 px; анимации отключаются при «уменьшить движение»; резюме печатается в A4.",
        page: "/resume",
      },
    ],
  },
  {
    title: "Интерфейс без фреймворков",
    area: "frontend",
    evidence: [
      {
        project: "agent",
        text: "Веб-интерфейс агента — чистые HTML, CSS и JavaScript, отдаются Express-сервером.",
      },
    ],
  },
  {
    title: "Интерактивные UI-эффекты",
    area: "frontend",
    evidence: [
      {
        project: "site",
        text: "Магнитные кнопки, 3D-наклон карточек, свечение за курсором — позиция пишется в DOM через requestAnimationFrame, без лишних ре-рендеров.",
        page: "/playground",
      },
    ],
  },

  // Backend & API
  {
    title: "Node.js и Express",
    area: "backend",
    evidence: [
      { project: "agent", text: "Express-сервер веб-интерфейса и health-check для хостинга." },
      { project: "aibot", text: "Express 5 как веб-сервер для проверки состояния бота." },
      { project: "botapi", text: "Express 5 — основа всего HTTP API." },
    ],
  },
  {
    title: "Проектирование REST API",
    area: "backend",
    evidence: [
      {
        project: "botapi",
        text: "Универсальный маршрут /bot/:method для любого метода Telegram Bot API, алиас /api/:method, готовые /sendMessage, /sendPhoto, /banUser и другие, плюс /health.",
      },
    ],
  },
  {
    title: "Авторизация по API-ключу",
    area: "backend",
    evidence: [
      {
        project: "botapi",
        text: "Ключ принимается в заголовке x-api-key, в Authorization: Bearer или параметром api_key; при POST ключ из адреса не пересылается в Telegram.",
      },
    ],
  },
  {
    title: "Серверный прокси к внешнему API",
    area: "backend",
    evidence: [
      {
        project: "site",
        text: "/api/chat: без хранения переписки, проверка входных данных, таймаут 20 секунд, понятные ошибки при перегрузке и сбоях провайдера.",
        page: "/code",
      },
    ],
  },
  {
    title: "Обмен сообщениями между сервисами",
    area: "backend",
    evidence: [
      {
        project: "botapi",
        text: "Защищённый HTTP-протокол для общения совместимых ботов между собой (/bots/messages), список соседей — в .env.",
      },
    ],
  },

  // Telegram
  {
    title: "Telegram Bot API",
    area: "telegram",
    evidence: [
      { project: "agent", text: "Бот на Telegraf: текст, голосовые и аудиосообщения." },
      { project: "aibot", text: "Бот на node-telegram-bot-api с командами и обработкой голоса." },
      { project: "botapi", text: "Любой метод Bot API доступен как REST-эндпоинт." },
    ],
  },
  {
    title: "Polling и webhook",
    area: "telegram",
    evidence: [
      {
        project: "botapi",
        text: "Режим выбирается переменной BOT_MODE: long polling, webhook на POST /telegram/webhook с секретом или только HTTP API.",
      },
    ],
  },
  {
    title: "Userbot на пользовательском аккаунте",
    area: "telegram",
    evidence: [
      {
        project: "aibot",
        text: "Вход в личный Telegram-аккаунт через библиотеку telegram (GramJS) и строковую сессию.",
      },
    ],
  },
  {
    title: "Inline-кнопки и подтверждение действий",
    area: "telegram",
    evidence: [
      {
        project: "aibot",
        text: "Ассистент готовит черновик ответа, а владелец решает кнопками «Отправить», «Редрафт» или «Отклонить».",
      },
    ],
  },

  // AI & LLM
  {
    title: "Интеграция LLM через OpenRouter",
    area: "ai",
    evidence: [
      { project: "aibot", text: "Ответы бота через OpenRouter, модель задаётся в .env." },
      { project: "botapi", text: "Модель, провайдер и собственный промпт настраиваются через переменные окружения." },
      { project: "site", text: "Чат в углу экрана — модель DeepSeek через OpenRouter.", page: "/ai-lab" },
    ],
  },
  {
    title: "Распознавание речи",
    area: "ai",
    evidence: [
      { project: "aibot", text: "Голосовые сообщения распознаются моделью Whisper через OpenRouter, с ограничением размера аудио." },
      { project: "botapi", text: "Бот скачивает голосовое из Telegram и распознаёт его через OpenRouter, с лимитом размера и таймаутом." },
    ],
  },
  {
    title: "AI-агент с ролями и инструментами",
    area: "ai",
    evidence: [
      {
        project: "agent",
        text: "Роли default, coder и architect; инструменты: веб-поиск, погода, YouTube, новости, чтение веб-страниц, генерация картинок, анализ кода проекта.",
      },
    ],
  },
  {
    title: "Память агента",
    area: "ai",
    evidence: [
      {
        project: "agent",
        text: "Долговременная память в PostgreSQL отдельно для каждого чата (запасной вариант — JSON-файл) и краткосрочный контекст до 100 сообщений.",
      },
    ],
  },
  {
    title: "Промпты и защита чата",
    area: "ai",
    evidence: [
      {
        project: "site",
        text: "Инструкция чата собирается из текстов сайта, учитывает открытую страницу, ссылки в ответах — только из белого списка; найден и исправлен баг с пустыми ответами.",
        page: "/code",
      },
    ],
  },

  // Data
  {
    title: "Автоматизация Excel и CSV",
    area: "data",
    evidence: [
      {
        project: "agent",
        text: "Заказ поставщику, перенос товара между магазинами по условиям, развозка неликвида, документы перемещения, отчёт «непроданное», правка ячеек и листов.",
      },
    ],
  },
  {
    title: "PostgreSQL",
    area: "data",
    evidence: [
      { project: "agent", text: "Таблицы памяти и проектов через драйвер pg." },
      { project: "aibot", text: "Serverless Postgres от Neon в зависимостях проекта." },
    ],
  },
  {
    title: "Бизнес-правила в конфигурации",
    area: "data",
    evidence: [
      {
        project: "agent",
        text: "Пороги заказа, запас в днях, префиксы артикулов и точки продаж вынесены в config.yaml, а не зашиты в код.",
      },
    ],
  },

  // Deploy
  {
    title: "Работа 24/7: VPS и PM2",
    area: "deploy",
    evidence: [
      {
        project: "agent",
        text: "Готовый PM2-конфиг для запуска бота на VPS: автозапуск при перезагрузке сервера и автоматический перезапуск при сбое.",
      },
    ],
  },
  {
    title: "Администрирование VPS-серверов",
    area: "deploy",
    evidence: [
      {
        project: "agent",
        text: "Для переноса на отдельный Linux VPS подготовлены служба systemd, отдельный пользователь службы, права 600 на .env, перенос данных по SSH, конфиг nginx с HTTPS-сертификатом через certbot и порядок проверки после переноса (папка deploy/; в README оговорено, что это подготовка, а не отчёт о действующем развёртывании).",
      },
      {
        project: "practice",
        text: "Заявлено владельцем сайта: администрирование VPS-серверов. Кроме набора выше, публичного кода, который это показывает, нет.",
      },
    ],
  },
  {
    title: "Туннелирование",
    area: "deploy",
    evidence: [
      {
        project: "botapi",
        text: "В README среди способов открыть webhook по HTTPS назван Cloudflare Tunnel — рядом с nginx, Caddy и Render.",
      },
      {
        project: "practice",
        text: "Заявлено владельцем сайта: настройка туннелирования. Публичных конфигов, которые это подтверждают, нет.",
      },
    ],
  },
  {
    title: "Поддомены и DNS-записи",
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: "У домена сайта записи CNAME для корня и поддомена www направлены на Vercel (docs/progress.md).",
      },
      {
        project: "agent",
        text: "Инструкция по DNS-записи A для домена на VPS и по открытию портов 80 и 443 (deploy/README.md).",
      },
      {
        project: "practice",
        text: "Заявлено владельцем сайта: создание поддоменов.",
      },
    ],
  },
  {
    title: "Cloudflare",
    area: "deploy",
    evidence: [
      {
        project: "site",
        text: "Домен сайта делегирован на нейм-серверы Cloudflare, DNS-записи для Vercel настроены в его панели (docs/progress.md).",
      },
      {
        project: "practice",
        text: "Заявлено владельцем сайта: работа с Cloudflare.",
      },
    ],
  },
  {
    title: "OVHcloud",
    area: "deploy",
    evidence: [
      {
        project: "practice",
        text: "Заявлено владельцем сайта: работа с OVHcloud. Публичных репозиториев, где это видно, нет.",
      },
    ],
  },
  {
    title: "Vercel",
    area: "deploy",
    evidence: [
      { project: "site", text: "Аналитика Vercel подключается только на инфраструктуре Vercel, чтобы не давать 404 в других местах." },
      { project: "aibot", text: "Vercel Speed Insights в зависимостях." },
    ],
  },
  {
    title: "Секреты и переменные окружения",
    area: "deploy",
    evidence: [
      { project: "site", text: "Ключ OpenRouter живёт только на сервере и никогда не попадает в браузер." },
      { project: "agent", text: "Настройки и ключи — через .env (dotenv)." },
      { project: "botapi", text: "API-ключ, режим бота (BOT_MODE) и список соседних ботов — через .env." },
    ],
  },

  // Quality
  {
    title: "Автотесты Playwright",
    area: "quality",
    evidence: [
      {
        project: "site",
        text: "Каждая страница проверяется на трёх ширинах экрана: нет горизонтальной прокрутки и ошибок в консоли.",
      },
    ],
  },
  {
    title: "Модульные тесты на node:test",
    area: "quality",
    evidence: [
      {
        project: "agent",
        text: "Тесты памяти, калькулятора, инструментов, режимов, Excel-сценариев, проектов и изоляции данных между чатами.",
      },
    ],
  },
  {
    title: "Линтер и проверка типов",
    area: "quality",
    evidence: [
      { project: "site", text: "ESLint и проверка типов TypeScript после каждой заметной правки." },
      { project: "agent", text: "ESLint в devDependencies." },
    ],
  },
];
