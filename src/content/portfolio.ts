import type { Locale } from "@/i18n/config";

// Same profile URL as profile.github; kept literal so client components that
// import this file do not pull the whole profile module into their bundle.
const github = "https://github.com/Artik-HP";
// Versions, download buttons and changelogs are NOT written here: each project
// names its GitHub repository in `repo`, and the cards take the latest
// release from the GitHub catalog (src/lib/github/) — a new release shows up
// without editing this file. Actions below are only links that are not releases.

export const githubRepositoriesUrl = github + "?tab=repositories";

type GroupId = "desktop" | "mobile" | "bots" | "web";

export const projectGroups: Record<Locale, { id: GroupId; label: string }[]> = {
  ru: [
    { id: "desktop", label: "Windows" },
    { id: "mobile", label: "Android" },
    { id: "bots", label: "Боты и автоматизация" },
    { id: "web", label: "Веб" },
  ],
  uk: [
    { id: "desktop", label: "Windows" },
    { id: "mobile", label: "Android" },
    { id: "bots", label: "Боти й автоматизація" },
    { id: "web", label: "Веб" },
  ],
  en: [
    { id: "desktop", label: "Windows" },
    { id: "mobile", label: "Android" },
    { id: "bots", label: "Bots and automation" },
    { id: "web", label: "Web" },
  ],
};

export type PortfolioProject = {
  slug: string;
  group: GroupId;
  name: string;
  type: string;
  description: string;
  highlights: string[];
  stack: string[];
  /** Repository name under github.com/Artik-HP: source link and releases. */
  repo?: string;
  /** Its earlier name: a cached catalog may still have it after a rename on GitHub. */
  formerRepo?: string;
  actions: { label: string; href: string }[];
  access?: string;
  image?: { src: string; alt: string; width: number; height: number };
};

/** What is the same in every language: ids, stack, repository, image file. */
type ProjectBase = Pick<PortfolioProject, "slug" | "group" | "stack" | "repo" | "formerRepo"> & {
  /** Link targets of the actions; labels come from the translations, same order. */
  actionHrefs: string[];
  image?: { src: string; width: number; height: number };
};

/** What is written per language. */
type ProjectText = Pick<PortfolioProject, "name" | "type" | "description" | "highlights" | "access"> & {
  actionLabels: string[];
  imageAlt?: string;
};

const base: ProjectBase[] = [
  {
    slug: "storeflow",
    group: "desktop",
    stack: ["Electron", "TypeScript", "React", "SQLite", "ExcelJS", "NSIS"],
    repo: "Excel-Business-Installer_Windows",
    actionHrefs: [],
    image: { src: "/portfolio/storeflow.webp", width: 1440, height: 787 },
  },
  {
    slug: "ringshift",
    group: "mobile",
    stack: ["Java", "Android SDK", "AndroidX", "SharedPreferences", "GitHub Actions"],
    repo: "RingShift_android",
    actionHrefs: [],
  },
  {
    slug: "rehearsal",
    group: "mobile",
    stack: ["TypeScript", "React", "Vite", "Capacitor", "Android SDK"],
    repo: "Rehearsing-an-awkward-conversation-with-an-AI_android",
    actionHrefs: [],
  },
  {
    slug: "ai-bot",
    group: "bots",
    stack: ["Node.js", "Telegram Bot API", "OpenRouter", "PostgreSQL"],
    repo: "Spark-for-ideas-Bot",
    formerRepo: "AI_BOT",
    actionHrefs: ["https://t.me/iskra_artik_bot"],
  },
  {
    slug: "ai-agent-artik",
    group: "bots",
    stack: ["Node.js", "Express", "Telegraf", "PostgreSQL", "ExcelJS", "PM2"],
    repo: "AI_Agent_Artik",
    // agent.orfexa.com is the owner's own deployment of this agent's web
    // interface (confirmed by the owner, 2026-12-14). It sits behind a
    // Cloudflare bot check, so its pages were not read for this description.
    actionHrefs: ["https://agent.orfexa.com/", "https://t.me/agent_artik_bot", "/demo"],
  },
  {
    slug: "pulsedesk",
    group: "desktop",
    stack: ["Electron", "Node.js", "SQLite", "Telegram Bot API", "OpenRouter"],
    repo: "PulseDesk_API_BOT",
    actionHrefs: [],
  },
  {
    slug: "perestanovshchik",
    group: "desktop",
    stack: ["Electron", "TypeScript", "React", "ExcelJS", "HyperFormula", "Vitest"],
    repo: "perestanovshchik",
    actionHrefs: [],
  },
  {
    slug: "promptforge",
    group: "mobile",
    stack: ["Kotlin", "Jetpack Compose", "Compose Desktop", "Room", "OkHttp", "OpenRouter"],
    repo: "PromptForge-AI",
    actionHrefs: [],
  },
  {
    slug: "orfexa",
    group: "web",
    stack: ["Next.js", "React", "TypeScript", "Auth.js", "Playwright", "Vercel"],
    repo: "freelance-portfolio",
    actionHrefs: ["/order#estimate", "/resume"],
  },
  {
    slug: "lumora",
    group: "web",
    stack: ["Next.js", "React", "TypeScript", "Playwright"],
    actionHrefs: ["/shop"],
  },
];

const text: Record<Locale, Record<string, ProjectText>> = {
  ru: {
    storeflow: {
      name: "StoreFlow Business Manager",
      type: "Складской учёт · Windows",
      description: "Приложение для малого бизнеса: товары, продажи, остатки, резервы и инвентаризация в одной локальной базе.",
      highlights: [
        "Выгрузка листа подсчёта в Excel и сверка фактических остатков перед проведением.",
        "Офлайн-лицензирование, отдельная демонстрационная база и резервное копирование.",
      ],
      actionLabels: [],
      access: "Windows 10/11 x64. Для знакомства откройте «Настройки → Демо-режим». Первый запуск даёт 72 часа пробного доступа. EXE без подписи Authenticode.",
      imageAlt: "Интерфейс StoreFlow с демонстрационными данными",
    },
    ringshift: {
      name: "RingShift",
      type: "Ротация рингтонов · Android",
      description: "Меняет мелодию после входящего вызова. Можно собрать очередь из своих файлов и временно остановить ротацию.",
      highlights: [
        "Управление очередью, журнал смен и пауза на один час.",
        "Обработка второго слота на Samsung One UI, экран состояния SIM и eSIM.",
      ],
      actionLabels: [],
      access: "Android 10+. Тестовая APK. После установки добавьте мелодии и разрешите приложению менять системный рингтон.",
    },
    rehearsal: {
      name: "Репетиция",
      type: "Тренажёр разговоров · Android",
      description: "Помогает подготовиться к собеседованию, сложному отказу или разговору о деньгах. Можно отвечать своими словами и повторять сцену.",
      highlights: [
        "Каталог готовых ситуаций, автономный собеседник и разбор ответов.",
        "Приватный режим, облачная тренировка с согласием и голосовые функции на поддерживаемых устройствах.",
      ],
      actionLabels: [],
      access: "Android 7.0+. Тестовая APK. Для знакомства откройте «Готовые сценарии» и выберите автономный формат. Он работает без аккаунта и сети.",
    },
    "ai-bot": {
      name: "Искра для идей",
      type: "Творческий помощник · Telegram",
      description: "Помогает развивать идеи, проводить мозговой штурм и сохранять удачные варианты в личный банк идей.",
      highlights: [
        "Подбор идей по теме и формату, работа с текстом, голосом и изображениями.",
        "AI-чат, память и интеграция моделей через OpenRouter.",
      ],
      actionLabels: ["Открыть @iskra_artik_bot"],
      access: "Если бот запросит доступ после /start, запросите его у автора. Публичного демо-пароля нет.",
    },
    "ai-agent-artik": {
      name: "AI Agent Artik",
      type: "Работа с Excel и задачами · Веб / Telegram / CLI",
      description: "Агент обрабатывает Excel и CSV: готовит заказы поставщику, перемещения между магазинами и отчёты по остаткам.",
      highlights: [
        "Получает рабочую книгу и возвращает результат в XLSX.",
        "Веб-версия работает на agent.orfexa.com, есть также Telegram и CLI. Для диалогов используется память по чатам.",
      ],
      actionLabels: ["Открыть веб-версию", "Открыть @agent_artik_bot", "Посмотреть сценарии"],
      access: "Для знакомства есть ролики на тестовых данных. Если веб-версия или бот запросят доступ, напишите автору.",
    },
    pulsedesk: {
      name: "PulseDesk",
      type: "Мониторинг сайтов и API · Windows",
      description: "Проверяет доступность, содержимое страниц, ответы API и срок TLS. Фиксирует сбой, ведёт историю и сообщает о восстановлении.",
      highlights: [
        "Подтверждение сбоя серией проверок, статусы инцидентов и повторная доставка уведомлений.",
        "Локальное демо имитирует сбой и восстановление, показывает сообщения для Telegram и журнал действий.",
      ],
      actionLabels: [],
      access: "Windows x64, портативный ZIP-архив из релиза. Запуск демонстрации на тестовых данных описан в README репозитория. Для демо не нужен токен.",
    },
    perestanovshchik: {
      name: "Перестановщик таблиц",
      type: "Работа с книгами Excel · Windows",
      description: "Перемещает и копирует данные в книгах Excel без установленного Microsoft Excel: строки, столбцы, листы и остатки между книгами.",
      highlights: [
        "Перенос остатков между открытыми книгами по артикулу и размеру, отбор строк по условиям и сохранение формул получателя.",
        "Рецепты для повторяющихся операций и команды обычными словами. AI через OpenRouter подключается по желанию.",
      ],
      actionLabels: [],
      access: "Windows 10/11. В релизе есть установщик и портативная версия, рядом — контрольные суммы SHA-256. Большинство операций работают локально.",
    },
    promptforge: {
      name: "PromptForge AI",
      type: "Студия промптов · Android / Windows",
      description: "Превращает черновую мысль в промпт, дорабатывает готовый текст, оценивает его и адаптирует под выбранную нейросеть.",
      highlights: [
        "Режимы от создания и аудита до цепочек и мета-промптов, 15 целевых пресетов и интервью для уточнения задачи.",
        "История версий, шаблоны, проекты и резервные копии хранятся на устройстве. Модели подключаются через OpenRouter.",
      ],
      actionLabels: [],
      access: "Android 8.0+ (APK с отладочной подписью) и Windows 10/11 x64 (MSI без подписи издателя, SmartScreen может предупредить). Редактор, библиотека и история работают без сети. Для генерации нужен свой ключ OpenRouter.",
    },
    orfexa: {
      name: "Orfexa",
      type: "Портфолио и приём заявок · Веб",
      description: "Этот сайт объединяет портфолио, резюме и форму брифа. Посетитель может изучить проекты или подготовить описание задачи с AI-ассистентом.",
      highlights: [
        "Три языка (украинский, русский, английский), адаптивные страницы, поиск по навигации и печатная версия резюме.",
        "Форма заявки с доставкой в Telegram и отдельный контур входа для аккаунтов.",
      ],
      actionLabels: ["Посмотреть форму брифа", "Открыть резюме"],
    },
    lumora: {
      name: "Lumora",
      type: "Демонстрационный каталог · Веб",
      description: "Учебная витрина косметики с категориями, фильтрами, страницами товаров и галереей.",
      highlights: ["Посетитель может найти товар по категории и открыть его карточку на телефоне или компьютере."],
      actionLabels: ["Открыть демо-магазин"],
    },
  },
  uk: {
    storeflow: {
      name: "StoreFlow Business Manager",
      type: "Складський облік · Windows",
      description: "Застосунок для малого бізнесу: товари, продажі, залишки, резерви й інвентаризація в одній локальній базі.",
      highlights: [
        "Вивантаження аркуша підрахунку в Excel і звірка фактичних залишків перед проведенням.",
        "Офлайн-ліцензування, окрема демонстраційна база й резервне копіювання.",
      ],
      actionLabels: [],
      access: "Windows 10/11 x64. Для знайомства відкрийте «Налаштування → Демо-режим». Перший запуск дає 72 години пробного доступу. EXE без підпису Authenticode.",
      imageAlt: "Інтерфейс StoreFlow із демонстраційними даними",
    },
    ringshift: {
      name: "RingShift",
      type: "Ротація рингтонів · Android",
      description: "Змінює мелодію після вхідного дзвінка. Можна зібрати чергу з власних файлів і тимчасово зупинити ротацію.",
      highlights: [
        "Керування чергою, журнал змін і пауза на одну годину.",
        "Обробка другого слота на Samsung One UI, екран стану SIM та eSIM.",
      ],
      actionLabels: [],
      access: "Android 10+. Тестовий APK. Після встановлення додайте мелодії й дозвольте застосунку змінювати системний рингтон.",
    },
    rehearsal: {
      name: "Репетиція",
      type: "Тренажер розмов · Android",
      description: "Допомагає підготуватися до співбесіди, складної відмови чи розмови про гроші. Можна відповідати своїми словами й повторювати сцену.",
      highlights: [
        "Каталог готових ситуацій, автономний співрозмовник і розбір відповідей.",
        "Приватний режим, хмарне тренування за згодою та голосові функції на підтримуваних пристроях.",
      ],
      actionLabels: [],
      access: "Android 7.0+. Тестовий APK. Для знайомства відкрийте «Готові сценарії» й виберіть автономний формат. Він працює без акаунта й мережі.",
    },
    "ai-bot": {
      name: "Іскра для ідей",
      type: "Творчий помічник · Telegram",
      description: "Допомагає розвивати ідеї, проводити мозковий штурм і зберігати вдалі варіанти в особистий банк ідей.",
      highlights: [
        "Добір ідей за темою й форматом, робота з текстом, голосом і зображеннями.",
        "AI-чат, пам’ять та інтеграція моделей через OpenRouter.",
      ],
      actionLabels: ["Відкрити @iskra_artik_bot"],
      access: "Якщо бот попросить доступ після /start, попросіть його в автора. Публічного демо-пароля немає.",
    },
    "ai-agent-artik": {
      name: "AI Agent Artik",
      type: "Робота з Excel і задачами · Веб / Telegram / CLI",
      description: "Агент обробляє Excel і CSV: готує замовлення постачальнику, переміщення між магазинами та звіти за залишками.",
      highlights: [
        "Отримує робочу книгу й повертає результат у XLSX.",
        "Веб-версія працює на agent.orfexa.com, є також Telegram і CLI. Для діалогів використовується пам’ять за чатами.",
      ],
      actionLabels: ["Відкрити веб-версію", "Відкрити @agent_artik_bot", "Переглянути сценарії"],
      access: "Для знайомства є ролики на тестових даних. Якщо веб-версія чи бот попросять доступ, напишіть автору.",
    },
    pulsedesk: {
      name: "PulseDesk",
      type: "Моніторинг сайтів і API · Windows",
      description: "Перевіряє доступність, вміст сторінок, відповіді API й строк TLS. Фіксує збій, веде історію та повідомляє про відновлення.",
      highlights: [
        "Підтвердження збою серією перевірок, статуси інцидентів і повторна доставка сповіщень.",
        "Локальне демо імітує збій і відновлення, показує повідомлення для Telegram і журнал дій.",
      ],
      actionLabels: [],
      access: "Windows x64, портативний ZIP-архів із релізу. Запуск демонстрації на тестових даних описано в README репозиторію. Для демо не потрібен токен.",
    },
    perestanovshchik: {
      name: "Перестановник таблиць",
      type: "Робота з книгами Excel · Windows",
      description: "Переміщує й копіює дані в книгах Excel без установленого Microsoft Excel: рядки, стовпці, аркуші й залишки між книгами.",
      highlights: [
        "Перенесення залишків між відкритими книгами за артикулом і розміром, добір рядків за умовами та збереження формул одержувача.",
        "Рецепти для повторюваних операцій і команди звичайними словами. AI через OpenRouter підключається за бажанням.",
      ],
      actionLabels: [],
      access: "Windows 10/11. У релізі є інсталятор і портативна версія, поруч — контрольні суми SHA-256. Більшість операцій працюють локально.",
    },
    promptforge: {
      name: "PromptForge AI",
      type: "Студія промптів · Android / Windows",
      description: "Перетворює чорнову думку на промпт, доопрацьовує готовий текст, оцінює його й адаптує під вибрану нейромережу.",
      highlights: [
        "Режими від створення й аудиту до ланцюжків і мета-промптів, 15 цільових пресетів та інтерв’ю для уточнення задачі.",
        "Історія версій, шаблони, проєкти й резервні копії зберігаються на пристрої. Моделі підключаються через OpenRouter.",
      ],
      actionLabels: [],
      access: "Android 8.0+ (APK з налагоджувальним підписом) і Windows 10/11 x64 (MSI без підпису видавця, SmartScreen може попередити). Редактор, бібліотека й історія працюють без мережі. Для генерації потрібен власний ключ OpenRouter.",
    },
    orfexa: {
      name: "Orfexa",
      type: "Портфоліо й прийом заявок · Веб",
      description: "Цей сайт об’єднує портфоліо, резюме й форму брифу. Відвідувач може переглянути проєкти або підготувати опис задачі з AI-асистентом.",
      highlights: [
        "Три мови (українська, російська, англійська), адаптивні сторінки, пошук по навігації й друкована версія резюме.",
        "Форма заявки з доставкою в Telegram і окремий контур входу для акаунтів.",
      ],
      actionLabels: ["Переглянути форму брифу", "Відкрити резюме"],
    },
    lumora: {
      name: "Lumora",
      type: "Демонстраційний каталог · Веб",
      description: "Навчальна вітрина косметики з категоріями, фільтрами, сторінками товарів і галереєю.",
      highlights: ["Відвідувач може знайти товар за категорією й відкрити його картку на телефоні чи комп’ютері."],
      actionLabels: ["Відкрити демо-магазин"],
    },
  },
  en: {
    storeflow: {
      name: "StoreFlow Business Manager",
      type: "Inventory management · Windows",
      description: "An app for small businesses: products, sales, stock, reservations and stocktaking in one local database.",
      highlights: [
        "Exports the count sheet to Excel and reconciles actual stock before posting.",
        "Offline licensing, a separate demo database and backups.",
      ],
      actionLabels: [],
      access: "Windows 10/11 x64. To try it, open “Settings → Demo mode”. The first launch gives 72 hours of trial access. The EXE has no Authenticode signature.",
      imageAlt: "StoreFlow interface with demo data",
    },
    ringshift: {
      name: "RingShift",
      type: "Ringtone rotation · Android",
      description: "Changes the ringtone after an incoming call. You can build a queue from your own files and pause the rotation.",
      highlights: [
        "Queue management, a change log and a one-hour pause.",
        "Handles the second slot on Samsung One UI, with a SIM and eSIM status screen.",
      ],
      actionLabels: [],
      access: "Android 10+. Test APK. After installing, add ringtones and allow the app to change the system ringtone.",
    },
    rehearsal: {
      name: "Rehearsal",
      type: "Conversation trainer · Android",
      description: "Helps you prepare for a job interview, a difficult refusal or a conversation about money. You answer in your own words and can replay the scene.",
      highlights: [
        "A catalog of ready-made situations, an offline conversation partner and feedback on your answers.",
        "Private mode, cloud practice with consent and voice features on supported devices.",
      ],
      actionLabels: [],
      access: "Android 7.0+. Test APK. To try it, open “Ready scenarios” and pick the offline format. It works without an account or network.",
    },
    "ai-bot": {
      name: "Iskra for Ideas",
      type: "Creative assistant · Telegram",
      description: "Helps develop ideas, run brainstorming sessions and save good options to a personal idea bank.",
      highlights: [
        "Ideas picked by topic and format, working with text, voice and images.",
        "AI chat, memory and models connected through OpenRouter.",
      ],
      actionLabels: ["Open @iskra_artik_bot"],
      access: "If the bot asks for access after /start, request it from the author. There is no public demo password.",
    },
    "ai-agent-artik": {
      name: "AI Agent Artik",
      type: "Excel and task automation · Web / Telegram / CLI",
      description: "The agent processes Excel and CSV files: prepares supplier orders, transfers between stores and stock reports.",
      highlights: [
        "Takes a workbook and returns the result as XLSX.",
        "The web version runs at agent.orfexa.com; there is also Telegram and a CLI. Conversations use per-chat memory.",
      ],
      actionLabels: ["Open the web version", "Open @agent_artik_bot", "Watch the scenarios"],
      access: "There are videos on test data to get acquainted. If the web version or the bot asks for access, write to the author.",
    },
    pulsedesk: {
      name: "PulseDesk",
      type: "Website and API monitoring · Windows",
      description: "Checks availability, page content, API responses and TLS expiry. Records a failure, keeps history and reports recovery.",
      highlights: [
        "A failure is confirmed by a series of checks, with incident statuses and notification redelivery.",
        "The local demo simulates a failure and recovery and shows the Telegram messages and the action log.",
      ],
      actionLabels: [],
      access: "Windows x64, a portable ZIP archive from the release. How to run the demo on test data is described in the repository README. The demo needs no token.",
    },
    perestanovshchik: {
      name: "Table Rearranger",
      type: "Working with Excel workbooks · Windows",
      description: "Moves and copies data in Excel workbooks without Microsoft Excel installed: rows, columns, sheets and stock between workbooks.",
      highlights: [
        "Moves stock between open workbooks by SKU and size, filters rows by conditions and keeps the recipient’s formulas.",
        "Recipes for repeated operations and commands in plain words. AI through OpenRouter is optional.",
      ],
      actionLabels: [],
      access: "Windows 10/11. The release has an installer and a portable version, with SHA-256 checksums next to them. Most operations run locally.",
    },
    promptforge: {
      name: "PromptForge AI",
      type: "Prompt studio · Android / Windows",
      description: "Turns a rough thought into a prompt, polishes finished text, rates it and adapts it to the chosen neural network.",
      highlights: [
        "Modes from creation and audit to chains and meta-prompts, 15 target presets and an interview to clarify the task.",
        "Version history, templates, projects and backups are stored on the device. Models are connected through OpenRouter.",
      ],
      actionLabels: [],
      access: "Android 8.0+ (APK with a debug signature) and Windows 10/11 x64 (MSI without a publisher signature, SmartScreen may warn). The editor, library and history work offline. Generation needs your own OpenRouter key.",
    },
    orfexa: {
      name: "Orfexa",
      type: "Portfolio and order intake · Web",
      description: "This website brings together the portfolio, the resume and a brief form. A visitor can explore the projects or prepare a task description with an AI assistant.",
      highlights: [
        "Three languages (Ukrainian, Russian, English), responsive pages, navigation search and a printable resume.",
        "An order form delivered to Telegram and a separate sign-in flow for accounts.",
      ],
      actionLabels: ["See the brief form", "Open the resume"],
    },
    lumora: {
      name: "Lumora",
      type: "Demo catalog · Web",
      description: "A training cosmetics storefront with categories, filters, product pages and a gallery.",
      highlights: ["A visitor can find a product by category and open its page on a phone or computer."],
      actionLabels: ["Open the demo shop"],
    },
  },
};

function build(locale: Locale): PortfolioProject[] {
  return base.map((b) => {
    const t = text[locale][b.slug];
    return {
      slug: b.slug,
      group: b.group,
      stack: b.stack,
      repo: b.repo,
      formerRepo: b.formerRepo,
      name: t.name,
      type: t.type,
      description: t.description,
      highlights: t.highlights,
      access: t.access,
      actions: b.actionHrefs.map((href, i) => ({ label: t.actionLabels[i], href })),
      image: b.image && { ...b.image, alt: t.imageAlt ?? t.name },
    };
  });
}

const byLocale: Record<Locale, PortfolioProject[]> = { ru: build("ru"), uk: build("uk"), en: build("en") };

export function getPortfolioProjects(locale: Locale): PortfolioProject[] {
  return byLocale[locale];
}

/** Russian list, for server code that is language-independent (GitHub catalog lookups). */
export const portfolioProjects = byLocale.ru;

export const repositoryUrl = (repo: string) => github + "/" + repo;

/** The curated project that describes a GitHub repository, if any. */
export function projectForRepo(repo: string, locale: Locale = "ru"): PortfolioProject | undefined {
  const name = repo.toLowerCase();
  return byLocale[locale].find((p) => [p.repo, p.formerRepo].some((r) => r?.toLowerCase() === name));
}

export function getFeaturedProjects(locale: Locale): PortfolioProject[] {
  return byLocale[locale].filter(({ slug }) => ["storeflow", "ringshift", "ai-bot"].includes(slug));
}

type Capability = { title: string; detail: string; project: string; example: string };

export const capabilities: Record<Locale, Capability[]> = {
  ru: [
    { title: "Приложения для Windows", detail: "Electron, TypeScript, React, SQLite, NSIS", project: "storeflow", example: "Учет товаров и инвентаризация" },
    { title: "Мобильная разработка", detail: "Java, Android SDK, AndroidX, Capacitor", project: "ringshift", example: "Очередь рингтонов и работа с Android SDK" },
    { title: "Боты и интеграции", detail: "Node.js, Telegram Bot API, PostgreSQL, OpenRouter", project: "ai-bot", example: "AI-бот с личным банком идей" },
    { title: "Обработка данных", detail: "ExcelJS, XLSX, CSV, SQLite", project: "ai-agent-artik", example: "Заказы поставщику и перемещения из Excel" },
    { title: "Веб и проверка качества", detail: "Next.js, React, TypeScript, Playwright, Vercel", project: "orfexa", example: "Портфолио, бриф и адаптивные страницы" },
    { title: "Веб-мониторинг", detail: "Node.js, HTTP, TLS, SQLite", project: "pulsedesk", example: "Проверки доступности и журнал инцидентов" },
  ],
  uk: [
    { title: "Застосунки для Windows", detail: "Electron, TypeScript, React, SQLite, NSIS", project: "storeflow", example: "Облік товарів та інвентаризація" },
    { title: "Мобільна розробка", detail: "Java, Android SDK, AndroidX, Capacitor", project: "ringshift", example: "Черга рингтонів і робота з Android SDK" },
    { title: "Боти й інтеграції", detail: "Node.js, Telegram Bot API, PostgreSQL, OpenRouter", project: "ai-bot", example: "AI-бот з особистим банком ідей" },
    { title: "Обробка даних", detail: "ExcelJS, XLSX, CSV, SQLite", project: "ai-agent-artik", example: "Замовлення постачальнику й переміщення з Excel" },
    { title: "Веб і перевірка якості", detail: "Next.js, React, TypeScript, Playwright, Vercel", project: "orfexa", example: "Портфоліо, бриф і адаптивні сторінки" },
    { title: "Веб-моніторинг", detail: "Node.js, HTTP, TLS, SQLite", project: "pulsedesk", example: "Перевірки доступності й журнал інцидентів" },
  ],
  en: [
    { title: "Windows apps", detail: "Electron, TypeScript, React, SQLite, NSIS", project: "storeflow", example: "Inventory and stocktaking" },
    { title: "Mobile development", detail: "Java, Android SDK, AndroidX, Capacitor", project: "ringshift", example: "Ringtone queue and the Android SDK" },
    { title: "Bots and integrations", detail: "Node.js, Telegram Bot API, PostgreSQL, OpenRouter", project: "ai-bot", example: "AI bot with a personal idea bank" },
    { title: "Data processing", detail: "ExcelJS, XLSX, CSV, SQLite", project: "ai-agent-artik", example: "Supplier orders and transfers from Excel" },
    { title: "Web and quality checks", detail: "Next.js, React, TypeScript, Playwright, Vercel", project: "orfexa", example: "Portfolio, brief and responsive pages" },
    { title: "Web monitoring", detail: "Node.js, HTTP, TLS, SQLite", project: "pulsedesk", example: "Availability checks and incident log" },
  ],
};
