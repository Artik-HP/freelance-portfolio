// Same profile URL as profile.github; kept literal so client components that
// import this file do not pull the whole profile module into their bundle.
const github = "https://github.com/Artik-HP";
// Installers live in the public releases of each project's own repository.
const release = (repo: string, tag: string, asset: string) =>
  github + "/" + repo + "/releases/download/" + tag + "/" + asset;
const code = (repo: string) => ({ label: "Код на GitHub", href: github + "/" + repo });

export const githubRepositoriesUrl = github + "?tab=repositories";

export const projectGroups = [
  { id: "desktop", label: "Windows" },
  { id: "mobile", label: "Android" },
  { id: "bots", label: "Боты и автоматизация" },
  { id: "web", label: "Веб" },
] as const;

export type PortfolioProject = {
  slug: string;
  group: (typeof projectGroups)[number]["id"];
  name: string;
  type: string;
  description: string;
  highlights: string[];
  stack: string[];
  actions: { label: string; href: string }[];
  access?: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "storeflow",
    group: "desktop",
    name: "StoreFlow Business Manager",
    type: "Складской учёт · Windows",
    description: "Приложение для малого бизнеса: товары, продажи, остатки, резервы и инвентаризация в одной локальной базе.",
    highlights: [
      "Выгрузка листа подсчёта в Excel и сверка фактических остатков перед проведением.",
      "Офлайн-лицензирование, отдельная демонстрационная база и резервное копирование.",
    ],
    stack: ["Electron", "TypeScript", "React", "SQLite", "ExcelJS", "NSIS"],
    actions: [
      { label: "Скачать Setup 5.5.4", href: release("Excel-Business-Installer_Windows", "v5.5.4", "StoreFlow-Setup-5.5.4.exe") },
      { label: "Скачать Portable 5.5.4", href: release("Excel-Business-Installer_Windows", "v5.5.4", "StoreFlow-Portable-5.5.4.exe") },
      code("Excel-Business-Installer_Windows"),
    ],
    access: "Windows 10/11 x64. Для знакомства откройте «Настройки → Демо-режим». Первый запуск даёт 72 часа пробного доступа. EXE без подписи Authenticode.",
    image: { src: "/portfolio/storeflow.webp", alt: "Интерфейс StoreFlow с демонстрационными данными", width: 1440, height: 787 },
  },
  {
    slug: "ringshift",
    group: "mobile",
    name: "RingShift",
    type: "Ротация рингтонов · Android",
    description: "Меняет мелодию после входящего вызова. Можно собрать очередь из своих файлов и временно остановить ротацию.",
    highlights: [
      "Управление очередью, журнал смен и пауза на один час.",
      "Обработка второго слота на Samsung One UI, экран состояния SIM и eSIM.",
    ],
    stack: ["Java", "Android SDK", "AndroidX", "SharedPreferences", "GitHub Actions"],
    actions: [
      { label: "Скачать APK 1.2.0", href: github + "/RingShift_android/raw/main/dist/RingShift-debug.apk" },
      code("RingShift_android"),
    ],
    access: "Android 10+. Тестовая APK. После установки добавьте мелодии и разрешите приложению менять системный рингтон.",
  },
  {
    slug: "rehearsal",
    group: "mobile",
    name: "Репетиция",
    type: "Тренажёр разговоров · Android",
    description: "Помогает подготовиться к собеседованию, сложному отказу или разговору о деньгах. Можно отвечать своими словами и повторять сцену.",
    highlights: [
      "Каталог готовых ситуаций, автономный собеседник и разбор ответов.",
      "Приватный режим, облачная тренировка с согласием и голосовые функции на поддерживаемых устройствах.",
    ],
    stack: ["TypeScript", "React", "Vite", "Capacitor", "Android SDK"],
    actions: [
      { label: "Скачать APK 11.0.1", href: release("Rehearsing-an-awkward-conversation-with-an-AI_android", "v11.0.1", "rehearsal-11.0.1-debug.apk") },
      code("Rehearsing-an-awkward-conversation-with-an-AI_android"),
    ],
    access: "Android 7.0+. Тестовая APK. Для знакомства откройте «Готовые сценарии» и выберите автономный формат. Он работает без аккаунта и сети.",
  },
  {
    slug: "ai-bot",
    group: "bots",
    name: "AI_BOT",
    type: "Творческий помощник · Telegram",
    description: "Помогает развивать идеи, проводить мозговой штурм и сохранять удачные варианты в личный банк идей.",
    highlights: [
      "Подбор идей по теме и формату, работа с текстом, голосом и изображениями.",
      "AI-чат, память и интеграция моделей через OpenRouter.",
    ],
    stack: ["Node.js", "Telegram Bot API", "OpenRouter", "PostgreSQL"],
    actions: [
      { label: "Открыть @chat_artik_bot", href: "https://t.me/chat_artik_bot" },
      code("AI_BOT"),
    ],
    access: "Если бот запросит доступ после /start, запросите его у автора. Публичного демо-пароля нет.",
  },
  {
    slug: "ai-agent-artik",
    group: "bots",
    name: "AI Agent Artik",
    type: "Работа с Excel и задачами · Telegram / CLI / веб",
    description: "Агент обрабатывает Excel и CSV: готовит заказы поставщику, перемещения между магазинами и отчёты по остаткам.",
    highlights: [
      "Получает рабочую книгу и возвращает результат в XLSX.",
      "Поддерживает веб-интерфейс, Telegram и CLI. Для диалогов используется память по чатам.",
    ],
    stack: ["Node.js", "Express", "Telegraf", "PostgreSQL", "ExcelJS", "PM2"],
    actions: [
      { label: "Открыть @ai_artik_bot", href: "https://t.me/ai_artik_bot" },
      { label: "Посмотреть сценарии", href: "/demo" },
      code("AI_Agent_Artik"),
    ],
    access: "Для знакомства есть ролики на тестовых данных. Если бот запросит доступ, напишите автору.",
  },
  {
    slug: "pulsedesk",
    group: "desktop",
    name: "PulseDesk",
    type: "Мониторинг сайтов и API · Windows",
    description: "Проверяет доступность, содержимое страниц, ответы API и срок TLS. Фиксирует сбой, ведёт историю и сообщает о восстановлении.",
    highlights: [
      "Подтверждение сбоя серией проверок, статусы инцидентов и повторная доставка уведомлений.",
      "Локальное демо имитирует сбой и восстановление, показывает сообщения для Telegram и журнал действий.",
    ],
    stack: ["Electron", "Node.js", "SQLite", "Telegram Bot API", "OpenRouter"],
    actions: [code("PulseDesk_API_BOT")],
    access: "Готового архива в открытом доступе сейчас нет. Запуск демонстрации на тестовых данных описан в README репозитория. Для демо не нужен токен.",
  },
  {
    slug: "perestanovshchik",
    group: "desktop",
    name: "Перестановщик таблиц",
    type: "Работа с книгами Excel · Windows",
    description: "Перемещает и копирует данные в книгах Excel без установленного Microsoft Excel: строки, столбцы, листы и остатки между книгами.",
    highlights: [
      "Перенос остатков между открытыми книгами по артикулу и размеру, отбор строк по условиям и сохранение формул получателя.",
      "Рецепты для повторяющихся операций и команды обычными словами. AI через OpenRouter подключается по желанию.",
    ],
    stack: ["Electron", "TypeScript", "React", "ExcelJS", "HyperFormula", "Vitest"],
    actions: [code("perestanovshchik")],
    access: "Windows 10/11. Готовой сборки в открытом доступе пока нет: установщик собирается из исходников по инструкции в README. Большинство операций работают локально.",
  },
  {
    slug: "promptforge",
    group: "mobile",
    name: "PromptForge AI",
    type: "Студия промптов · Android / Windows",
    description: "Превращает черновую мысль в промпт, дорабатывает готовый текст, оценивает его и адаптирует под выбранную нейросеть.",
    highlights: [
      "Режимы от создания и аудита до цепочек и мета-промптов, 15 целевых пресетов и интервью для уточнения задачи.",
      "История версий, шаблоны, проекты и резервные копии хранятся на устройстве. Модели подключаются через OpenRouter.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Compose Desktop", "Room", "OkHttp", "OpenRouter"],
    actions: [
      { label: "Скачать APK 1.6.0", href: release("PromptForge-AI", "v1.6.0", "PromptForge-AI-v1.6.0.apk") },
      { label: "Скачать MSI 1.6.0", href: release("PromptForge-AI", "v1.6.0", "PromptForge-AI-Windows-v1.6.0.msi") },
      code("PromptForge-AI"),
    ],
    access: "Android 8.0+ (APK с отладочной подписью) и Windows 10/11 x64 (MSI без подписи издателя, SmartScreen может предупредить). Редактор, библиотека и история работают без сети. Для генерации нужен свой ключ OpenRouter.",
  },
  {
    slug: "orfexa",
    group: "web",
    name: "Orfexa",
    type: "Портфолио и приём заявок · Веб",
    description: "Этот сайт объединяет портфолио, резюме и форму брифа. Посетитель может изучить проекты или подготовить описание задачи с AI-ассистентом.",
    highlights: [
      "Адаптивные страницы, поиск по навигации и печатная версия резюме.",
      "Форма заявки с доставкой в Telegram и отдельный контур входа для аккаунтов.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Auth.js", "Playwright", "Vercel"],
    actions: [{ label: "Посмотреть форму брифа", href: "/estimate" }, { label: "Открыть резюме", href: "/resume" }],
  },
  {
    slug: "lumora",
    group: "web",
    name: "Lumora",
    type: "Демонстрационный каталог · Веб",
    description: "Учебная витрина косметики с категориями, фильтрами, страницами товаров и галереей.",
    highlights: ["Посетитель может найти товар по категории и открыть его карточку на телефоне или компьютере."],
    stack: ["Next.js", "React", "TypeScript", "Playwright"],
    actions: [{ label: "Открыть демо-магазин", href: "/shop" }],
  },
];

export const featuredProjects = portfolioProjects.filter(({ slug }) =>
  ["storeflow", "ringshift", "ai-bot"].includes(slug),
);

export const capabilities = [
  { title: "Приложения для Windows", detail: "Electron, TypeScript, React, SQLite, NSIS", project: "storeflow", example: "Учет товаров и инвентаризация" },
  { title: "Мобильная разработка", detail: "Java, Android SDK, AndroidX, Capacitor", project: "ringshift", example: "Очередь рингтонов и работа с Android SDK" },
  { title: "Боты и интеграции", detail: "Node.js, Telegram Bot API, PostgreSQL, OpenRouter", project: "ai-bot", example: "AI-бот с личным банком идей" },
  { title: "Обработка данных", detail: "ExcelJS, XLSX, CSV, SQLite", project: "ai-agent-artik", example: "Заказы поставщику и перемещения из Excel" },
  { title: "Веб и проверка качества", detail: "Next.js, React, TypeScript, Playwright, Vercel", project: "orfexa", example: "Портфолио, бриф и адаптивные страницы" },
  { title: "Веб-мониторинг", detail: "Node.js, HTTP, TLS, SQLite", project: "pulsedesk", example: "Проверки доступности и журнал инцидентов" },
];
