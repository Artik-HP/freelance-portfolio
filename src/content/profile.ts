export const profile = {
  name: "Artem",
  email: "artik95android@gmail.com",
  phone: "+380 50 944 69 12",
  github: "https://github.com/Artik-HP",
  freelance: "https://freelancehunt.com/freelancer/ArtikXXX.html",
  about:
    "Я Artem, на GitHub — Artik-HP. Разрабатываю приложения для Windows и Android, Telegram-ботов и веб-инструменты. В своих проектах работаю с локальными базами, Excel, внешними API и AI-моделями. Собираю приложения, проверяю ключевые сценарии и довожу их до запуска.",
  skills:
    "TypeScript, JavaScript, Java, React, Next.js, Node.js, Electron, Android SDK, Capacitor, SQLite, PostgreSQL, ExcelJS, Telegram Bot API, OpenRouter и Playwright.",
  languages: "Русский и украинский — свободно, английский — базовый.",
  title: "Приложения, боты и веб-инструменты.",
};
export const services = [
  {
    number: "01",
    title: "Лендинги и сайты услуг",
    description:
      "Представить продукт, объяснить преимущества и помочь клиенту связаться с вами.",
    details:
      "Одна страница или несколько связанных разделов: главный экран с понятным предложением, описание услуг или товаров, ответы на частые вопросы и способ связаться с вами. Подхожу к тексту и структуре так, чтобы посетитель быстро понимал, что вы предлагаете.",
  },
  {
    number: "02",
    title: "Каталоги и интерфейсы",
    description:
      "Показать ассортимент, настроить поиск и фильтры, упростить работу с данными.",
    details:
      "Сетка товаров или карточек с поиском, категориями и сортировкой, которые работают совместно. При необходимости — сохранение выбора пользователя (избранное, фильтры) между посещениями через localStorage, без отдельной базы данных.",
  },
  {
    number: "03",
    title: "Доработка сайтов",
    description:
      "Исправить вёрстку, адаптировать страницы для телефона и добавить нужные функции.",
    details:
      "Правки в существующем проекте: адаптация под телефоны и планшеты, исправление вёрстки, добавление интерфейса для работы с данными — поиск, статусы, редактирование записей.",
  },
];
export const process = [
  {
    title: "Обсуждаем задачу",
    description:
      "Фиксируем страницы, функции, материалы и критерии готовности.",
    details:
      "Созваниваемся или переписываемся, чтобы понять, кому нужен сайт и что он должен уметь. Фиксируем список страниц и функций, какие тексты и изображения уже готовы, а какие нужно подготовить, и по каким признакам вы поймёте, что сайт готов.",
  },
  {
    title: "Собираем и показываем",
    description:
      "Делаем первую версию, смотрим результат и уточняем детали.",
    details:
      "Собираю рабочую версию на реальном адресе, а не в виде статичных картинок. Вы смотрите, как это работает на своём телефоне и компьютере, и отмечаете, что поправить — вношу правки и показываю снова.",
  },
  {
    title: "Проверяем и запускаем",
    description:
      "Проверяем основные сценарии и адаптивность, готовим сайт к публикации.",
    details:
      "Прохожу по сайту на разных размерах экрана, проверяю ссылки, формы и текстовые сценарии. После подтверждения помогаю опубликовать сайт и подключить домен.",
  },
];
// The old /skills matrix (Frontend / Практики / Данные на клиенте) lived
// here; it duplicated the resume, so /skills now uses src/content/skills.ts —
// every skill with where it was actually applied.
export const tools = [
  {
    group: "Контроль версий и хостинг",
    items: ["Git", "GitHub", "Vercel", "Cloudflare", "OVHcloud"],
  },
  {
    group: "Сборка и тестирование",
    items: ["npm", "Next.js CLI / Turbopack", "Playwright"],
  },
  {
    group: "AI в рабочем процессе",
    items: ["Codex", "Claude Code"],
  },
];
export const stack = [
  { label: "Next.js", category: "core" },
  { label: "React", category: "core" },
  { label: "TypeScript", category: "core" },
  { label: "CSS", category: "frontend" },
  { label: "localStorage", category: "frontend" },
  { label: "Git / GitHub", category: "tools" },
  { label: "Vercel", category: "tools" },
  { label: "Playwright", category: "tools" },
  { label: "Codex", category: "ai" },
  { label: "Claude Code", category: "ai" },
];
export const experience = [
  {
    title: "Практика через реальные проекты",
    details:
      "Закреплял React, Next.js и TypeScript не на учебных упражнениях, а на работающих интерфейсах: с формами, валидацией, состоянием и сохранением данных.",
  },
  {
    title: "Приложения для Windows и Android",
    details:
      "StoreFlow ведёт складской учёт и сверяет остатки через Excel. RingShift управляет ротацией рингтонов, а «Репетиция» даёт потренировать разговор в автономном сценарии.",
  },
  {
    title: "AI как часть рабочего процесса",
    details:
      "Использую Codex и Claude Code, чтобы быстрее проходить рутинные шаги. Каждое решение проверяю и тестирую вручную на реальных сценариях, прежде чем считать задачу готовой.",
  },
  {
    title: "Это портфолио",
    details:
      "Собрал и задокументировал текущий сайт как рабочую витрину подхода: честный список того, что реализовано, и открыто названные ограничения текущего этапа.",
  },
];
export const now = {
  focus:
    "Обновляю StoreFlow и Android-приложения, поддерживаю проекты с Telegram и AI. В текущем портфолио показываю, как запустить приложения и воспроизвести демонстрационные сценарии.",
  learning:
    "Изучаю, как встраивать AI-инструменты (Codex, Claude Code) в рабочий процесс так, чтобы они ускоряли рутину, но не подменяли ручную проверку результата.",
  updated: "Обновлено 6 декабря 2026 года.",
};
export const automation = {
  intro:
    "Занимаюсь разработкой современных веб-приложений, автоматизацией и созданием AI-инструментов. Работаю преимущественно с JavaScript и Node.js: серверная логика, API-интеграции, Telegram-боты, AI-агенты и веб-интерфейсы.",
  practice:
    "В своих проектах работаю с REST API, базами данных, внешними AI-моделями и различными сервисами. Есть опыт развёртывания на Vercel, Render и VPS: администрирую VPS-серверы, настраиваю приложения для круглосуточной работы (PM2), туннелирование, собственные домены и поддомены, работаю с Cloudflare и OVHcloud.",
  interest:
    "Особенно интересны проекты, где программирование сочетается с автоматизацией и искусственным интеллектом: AI-ассистенты, боты, внутренние инструменты для бизнеса и веб-сервисы.",
};
export const automationSkills = [
  {
    group: "Язык и платформа",
    items: ["JavaScript / Node.js", "HTML / CSS"],
  },
  {
    group: "Веб и боты",
    items: ["Next.js и современные веб-интерфейсы", "Telegram Bot API"],
  },
  {
    group: "Интеграции и AI",
    items: [
      "REST API и интеграции сторонних сервисов",
      "AI API и разработка AI-агентов",
      "Работа с XLSX/Excel из приложений",
    ],
  },
  {
    group: "Инфраструктура и практика",
    items: [
      "Git / GitHub",
      "Базы данных",
      "Vercel / Render",
      "PM2 и запуск серверных приложений 24/7",
      "Отладка, рефакторинг и улучшение существующего кода",
    ],
  },
  {
    group: "Серверы, сеть и DNS",
    items: [
      "Администрирование VPS-серверов",
      "Туннелирование",
      "Домены и поддомены, DNS-записи",
      "Cloudflare",
      "OVHcloud",
    ],
  },
];
// Same real skills as `skills`/`automationSkills`/`tools` above, regrouped
// by function (not by "frontend vs. practices vs. AI-process") for the
// resume page — a reader scanning a resume looks for "Backend"/"DevOps",
// not the dev-workflow categories the /skills page uses.
export const resumeSkillGroups = [
  {
    icon: "code" as const,
    title: "Frontend / Web",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Адаптивная вёрстка",
      "Современные интерфейсы",
    ],
  },
  {
    icon: "code" as const,
    title: "Windows и Android",
    items: [
      "Electron / NSIS",
      "Java / Android SDK",
      "AndroidX / SharedPreferences",
      "Capacitor",
      "Сборка EXE и APK",
    ],
  },
  {
    icon: "server" as const,
    title: "Backend",
    items: [
      "Node.js",
      "REST API",
      "Серверная логика",
      "Работа с внешними API",
      "SQLite / PostgreSQL",
      "Интеграции сервисов",
    ],
  },
  {
    icon: "bot" as const,
    title: "Боты / AI",
    items: [
      "Telegram Bot API",
      "Разработка Telegram-ботов",
      "AI-агенты",
      "Интеграция LLM / API",
      "AI-ассистенты",
      "Автоматизация задач",
    ],
  },
  {
    icon: "database" as const,
    title: "Данные / Автоматизация",
    items: [
      "XLSX / Excel",
      "Чтение, изменение и создание XLSX-файлов",
      "ExcelJS",
      "Базы данных",
      "Автоматизация обработки данных",
    ],
  },
  {
    icon: "deploy" as const,
    title: "DevOps / Деплой",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "PM2",
      "Деплой приложений",
      "Настройка работы 24/7",
    ],
  },
  // VPS and "Подключение доменов" used to sit in the DevOps card above; they
  // moved here in their precise form so nothing is listed twice.
  {
    icon: "network" as const,
    title: "Серверы / Сеть",
    items: [
      "Администрирование VPS-серверов",
      "Туннелирование",
      "Домены и поддомены",
      "DNS-записи",
      "Cloudflare",
      "OVHcloud",
    ],
  },
  {
    icon: "sparkle" as const,
    title: "AI Development Tools",
    items: [
      "Claude Code",
      "Codex",
      "Проектирование архитектуры с AI",
      "Анализ кода",
      "Рефакторинг",
      "Поиск ошибок",
      "Ускорение разработки",
    ],
  },
];
// A real, independently-running project (not a portfolio demo): no local
// screenshot or /demos page exists for it, so it's rendered with its own
// card variant (external-cover) instead of reusing the `projects` shape
// below, which assumes a real preview image and an on-site demo route.
export const externalProjects = [
  {
    title: "AI_Agent_Artik",
    url: "/projects#ai-agent-artik",
    description:
      "Персональный AI-агент на Node.js, не демонстрация для портфолио. Работает как консольный ассистент, Telegram-бот и веб-интерфейс: роли для обычных, учебных и архитектурных задач, память по чатам в PostgreSQL, поиск и анализ веб-страниц, работа с Excel/CSV — от заказа поставщику до перемещений и отчётов. Для круглосуточного запуска подготовлен PM2-конфиг.",
    tags: ["Node.js", "Telegram-бот", "PostgreSQL"],
    telegram: { handle: "@ai_artik_bot", url: "https://t.me/ai_artik_bot" },
    cover: "agent" as const,
  },
  {
    title: "AI_BOT",
    url: "https://github.com/Artik-HP/AI_BOT",
    description:
      "Telegram-бот на Node.js для совместного поиска и развития идей. Генерирует варианты с программно выбранной «искрой», ведёт личный банк идей, поддерживает мозговой штурм и творческие приёмы; сохраняет обычный AI-чат с голосом, фото, памятью, userbot и ассистентом черновиков с подтверждением отправки. В проекте также есть закрытый доступ, PostgreSQL-учёт пользователей и AI-лаборатория; модели подключаются через OpenRouter.",
    tags: ["Node.js", "Telegram Bot API", "OpenRouter"],
    telegram: { handle: "@chat_artik_bot", url: "https://t.me/chat_artik_bot" },
    cover: "chat" as const,
  },
  {
    title: "PulseDesk",
    url: "https://github.com/Artik-HP/PulseDesk_API_BOT",
    description:
      "Модульный Telegram-бот для контроля сайтов, API и инцидентов. Проверяет доступность, нужный текст и срок TLS-сертификата, открывает инцидент после подтверждённого сбоя, ведёт историю в SQLite, доставляет уведомления с повторными попытками и сообщает о восстановлении. AI-ассистент через OpenRouter разбирает инциденты, проверяет смысл страницы, готовит отчёты и предлагает новые проверки. Рабочий запуск Telegram ещё требует отдельной приёмки с новым токеном; локальная демонстрация использует тестовые данные.",
    tags: ["Node.js", "SQLite", "Telegram Bot API"],
    cover: "gateway" as const,
  },
];
// The three local demo apps (cleaning/furniture/requests) that used to live
// here were removed at the owner's request in favor of the real external
// projects above — see docs/progress.md for why and what that touched.
