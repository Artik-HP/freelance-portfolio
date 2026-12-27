import type { Locale } from "@/i18n/config";

// Contacts are the same in every language.
export const profile = {
  email: "artik95android@gmail.com",
  phone: "+380 50 944 69 12",
  github: "https://github.com/Artik-HP",
  freelance: "https://freelancehunt.com/freelancer/ArtikXXX.html",
};

// Everything below is written once per language. Russian is the original;
// Ukrainian and English are translations of the same facts — nothing is
// added in translation (AGENTS.md: never invent experience or results).

type ProfileText = {
  name: string;
  /** Genitive/possessive form for phrases like "Портфолио Артёма". */
  nameOf: string;
  about: string;
  skills: string;
  languages: string;
  title: string;
};

export const profileText: Record<Locale, ProfileText> = {
  ru: {
    name: "Артём Чайковский",
    nameOf: "Артёма Чайковского",
    about:
      "Я Артём Чайковский, на GitHub — Artik-HP. Разрабатываю приложения для Windows и Android, Telegram-ботов и веб-инструменты. В своих проектах работаю с локальными базами, Excel, внешними API и AI-моделями. Собираю приложения, проверяю ключевые сценарии и довожу их до запуска.",
    skills:
      "TypeScript, JavaScript, Java, React, Next.js, Node.js, Electron, Android SDK, Capacitor, SQLite, PostgreSQL, ExcelJS, Telegram Bot API, OpenRouter и Playwright.",
    languages: "Русский и украинский — свободно, английский — базовый.",
    title: "Приложения, боты и веб-инструменты.",
  },
  uk: {
    name: "Артем Чайковський",
    nameOf: "Артема Чайковського",
    about:
      "Я Артем Чайковський, на GitHub — Artik-HP. Розробляю застосунки для Windows і Android, Telegram-ботів і веб-інструменти. У своїх проєктах працюю з локальними базами, Excel, зовнішніми API та AI-моделями. Збираю застосунки, перевіряю ключові сценарії й доводжу їх до запуску.",
    skills:
      "TypeScript, JavaScript, Java, React, Next.js, Node.js, Electron, Android SDK, Capacitor, SQLite, PostgreSQL, ExcelJS, Telegram Bot API, OpenRouter і Playwright.",
    languages: "Російська й українська — вільно, англійська — базова.",
    title: "Застосунки, боти й веб-інструменти.",
  },
  en: {
    name: "Artem Chaikovskyi",
    nameOf: "Artem Chaikovskyi’s",
    about:
      "I’m Artem Chaikovskyi, Artik-HP on GitHub. I build Windows and Android apps, Telegram bots and web tools. In my projects I work with local databases, Excel, external APIs and AI models. I put the apps together, test the key scenarios and take them through to launch.",
    skills:
      "TypeScript, JavaScript, Java, React, Next.js, Node.js, Electron, Android SDK, Capacitor, SQLite, PostgreSQL, ExcelJS, Telegram Bot API, OpenRouter and Playwright.",
    languages: "Russian and Ukrainian — fluent, English — basic.",
    title: "Apps, bots and web tools.",
  },
};

type Service = { number: string; title: string; description: string; details: string };

export const services: Record<Locale, Service[]> = {
  ru: [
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
  ],
  uk: [
    {
      number: "01",
      title: "Лендинги й сайти послуг",
      description:
        "Представити продукт, пояснити переваги й допомогти клієнту зв’язатися з вами.",
      details:
        "Одна сторінка або кілька пов’язаних розділів: головний екран зі зрозумілою пропозицією, опис послуг чи товарів, відповіді на часті запитання та спосіб зв’язатися з вами. Підходжу до тексту й структури так, щоб відвідувач швидко розумів, що ви пропонуєте.",
    },
    {
      number: "02",
      title: "Каталоги та інтерфейси",
      description:
        "Показати асортимент, налаштувати пошук і фільтри, спростити роботу з даними.",
      details:
        "Сітка товарів або карток із пошуком, категоріями й сортуванням, які працюють разом. За потреби — збереження вибору користувача (обране, фільтри) між відвідуваннями через localStorage, без окремої бази даних.",
    },
    {
      number: "03",
      title: "Доопрацювання сайтів",
      description:
        "Виправити верстку, адаптувати сторінки для телефона й додати потрібні функції.",
      details:
        "Правки в наявному проєкті: адаптація під телефони й планшети, виправлення верстки, додавання інтерфейсу для роботи з даними — пошук, статуси, редагування записів.",
    },
  ],
  en: [
    {
      number: "01",
      title: "Landing pages and service websites",
      description:
        "Present the product, explain its advantages and help the customer get in touch with you.",
      details:
        "One page or several linked sections: a hero screen with a clear offer, a description of services or products, answers to common questions and a way to contact you. I shape the text and structure so that a visitor quickly understands what you offer.",
    },
    {
      number: "02",
      title: "Catalogs and interfaces",
      description:
        "Show the range, set up search and filters, make data easier to work with.",
      details:
        "A grid of products or cards with search, categories and sorting that work together. If needed, the user’s choices (favorites, filters) are kept between visits with localStorage, without a separate database.",
    },
    {
      number: "03",
      title: "Improving existing websites",
      description:
        "Fix the layout, adapt pages for phones and add the features you need.",
      details:
        "Changes to an existing project: adapting it to phones and tablets, fixing the layout, adding interfaces for working with data — search, statuses, editing records.",
    },
  ],
};

type Step = { title: string; description: string; details: string };

export const process: Record<Locale, Step[]> = {
  ru: [
    {
      title: "Обсуждаем задачу",
      description: "Фиксируем страницы, функции, материалы и критерии готовности.",
      details:
        "Созваниваемся или переписываемся, чтобы понять, кому нужен сайт и что он должен уметь. Фиксируем список страниц и функций, какие тексты и изображения уже готовы, а какие нужно подготовить, и по каким признакам вы поймёте, что сайт готов.",
    },
    {
      title: "Собираем и показываем",
      description: "Делаем первую версию, смотрим результат и уточняем детали.",
      details:
        "Собираю рабочую версию на реальном адресе, а не в виде статичных картинок. Вы смотрите, как это работает на своём телефоне и компьютере, и отмечаете, что поправить — вношу правки и показываю снова.",
    },
    {
      title: "Проверяем и запускаем",
      description: "Проверяем основные сценарии и адаптивность, готовим сайт к публикации.",
      details:
        "Прохожу по сайту на разных размерах экрана, проверяю ссылки, формы и текстовые сценарии. После подтверждения помогаю опубликовать сайт и подключить домен.",
    },
  ],
  uk: [
    {
      title: "Обговорюємо задачу",
      description: "Фіксуємо сторінки, функції, матеріали й критерії готовності.",
      details:
        "Телефонуємо чи листуємося, щоб зрозуміти, кому потрібен сайт і що він має вміти. Фіксуємо перелік сторінок і функцій, які тексти й зображення вже готові, а які треба підготувати, і за якими ознаками ви зрозумієте, що сайт готовий.",
    },
    {
      title: "Збираємо й показуємо",
      description: "Робимо першу версію, дивимося результат і уточнюємо деталі.",
      details:
        "Збираю робочу версію на реальній адресі, а не у вигляді статичних картинок. Ви дивитеся, як це працює на вашому телефоні й комп’ютері, і позначаєте, що виправити, — вношу правки й показую знову.",
    },
    {
      title: "Перевіряємо й запускаємо",
      description: "Перевіряємо основні сценарії та адаптивність, готуємо сайт до публікації.",
      details:
        "Проходжу сайтом на різних розмірах екрана, перевіряю посилання, форми й текстові сценарії. Після підтвердження допомагаю опублікувати сайт і підключити домен.",
    },
  ],
  en: [
    {
      title: "We discuss the task",
      description: "We agree on the pages, features, materials and what “done” means.",
      details:
        "We talk or write to each other to understand who the website is for and what it has to do. We pin down the list of pages and features, which texts and images are ready and which still need preparing, and how you will know the website is finished.",
    },
    {
      title: "I build and show it",
      description: "I make the first version, we look at it and refine the details.",
      details:
        "I build a working version at a real address, not a set of static pictures. You see how it works on your own phone and computer and mark what to change — I make the changes and show it again.",
    },
    {
      title: "We test and launch",
      description: "We check the main scenarios and responsiveness and prepare the site for publishing.",
      details:
        "I go through the website at different screen sizes and check links, forms and text scenarios. Once you confirm, I help publish the site and connect the domain.",
    },
  ],
};

// The old /skills matrix (Frontend / Практики / Данные на клиенте) lived
// here; it duplicated the resume, so /skills now uses src/content/skills.ts —
// every skill with where it was actually applied.
type ToolGroup = { group: string; items: string[] };

export const tools: Record<Locale, ToolGroup[]> = {
  ru: [
    { group: "Контроль версий и хостинг", items: ["Git", "GitHub", "Vercel", "Cloudflare", "OVHcloud"] },
    { group: "Сборка и тестирование", items: ["npm", "Next.js CLI / Turbopack", "Playwright"] },
    { group: "AI в рабочем процессе", items: ["Codex", "Claude Code"] },
  ],
  uk: [
    { group: "Контроль версій і хостинг", items: ["Git", "GitHub", "Vercel", "Cloudflare", "OVHcloud"] },
    { group: "Збирання й тестування", items: ["npm", "Next.js CLI / Turbopack", "Playwright"] },
    { group: "AI в робочому процесі", items: ["Codex", "Claude Code"] },
  ],
  en: [
    { group: "Version control and hosting", items: ["Git", "GitHub", "Vercel", "Cloudflare", "OVHcloud"] },
    { group: "Build and testing", items: ["npm", "Next.js CLI / Turbopack", "Playwright"] },
    { group: "AI in the workflow", items: ["Codex", "Claude Code"] },
  ],
};

// Technology names are the same in every language.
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

type ExperienceItem = { title: string; details: string };

export const experience: Record<Locale, ExperienceItem[]> = {
  ru: [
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
  ],
  uk: [
    {
      title: "Практика через реальні проєкти",
      details:
        "Закріплював React, Next.js і TypeScript не на навчальних вправах, а на робочих інтерфейсах: із формами, валідацією, станом і збереженням даних.",
    },
    {
      title: "Застосунки для Windows і Android",
      details:
        "StoreFlow веде складський облік і звіряє залишки через Excel. RingShift керує ротацією рингтонів, а «Репетиція» дає потренувати розмову в автономному сценарії.",
    },
    {
      title: "AI як частина робочого процесу",
      details:
        "Використовую Codex і Claude Code, щоб швидше проходити рутинні кроки. Кожне рішення перевіряю й тестую вручну на реальних сценаріях, перш ніж вважати задачу готовою.",
    },
    {
      title: "Це портфоліо",
      details:
        "Зібрав і задокументував поточний сайт як робочу вітрину підходу: чесний перелік того, що реалізовано, і відкрито названі обмеження поточного етапу.",
    },
  ],
  en: [
    {
      title: "Learning through real projects",
      details:
        "I strengthened my React, Next.js and TypeScript skills not on training exercises but on working interfaces: with forms, validation, state and data persistence.",
    },
    {
      title: "Windows and Android apps",
      details:
        "StoreFlow keeps stock records and reconciles inventory through Excel. RingShift rotates ringtones, and Rehearsal lets you practice a conversation in an offline scenario.",
    },
    {
      title: "AI as part of the workflow",
      details:
        "I use Codex and Claude Code to get through routine steps faster. I check and test every solution by hand on real scenarios before I consider a task done.",
    },
    {
      title: "This portfolio",
      details:
        "I built and documented this website as a working showcase of my approach: an honest list of what is implemented and openly stated limits of the current stage.",
    },
  ],
};

type Now = { focus: string; learning: string; updated: string };

export const now: Record<Locale, Now> = {
  ru: {
    focus:
      "Обновляю StoreFlow и Android-приложения, поддерживаю проекты с Telegram и AI. В текущем портфолио показываю, как запустить приложения и воспроизвести демонстрационные сценарии.",
    learning:
      "Изучаю, как встраивать AI-инструменты (Codex, Claude Code) в рабочий процесс так, чтобы они ускоряли рутину, но не подменяли ручную проверку результата.",
    updated: "Обновлено 6 декабря 2026 года.",
  },
  uk: {
    focus:
      "Оновлюю StoreFlow і Android-застосунки, підтримую проєкти з Telegram і AI. У поточному портфоліо показую, як запустити застосунки й відтворити демонстраційні сценарії.",
    learning:
      "Вивчаю, як вбудовувати AI-інструменти (Codex, Claude Code) у робочий процес так, щоб вони пришвидшували рутину, але не підміняли ручну перевірку результату.",
    updated: "Оновлено 6 грудня 2026 року.",
  },
  en: {
    focus:
      "I’m updating StoreFlow and the Android apps and maintaining the Telegram and AI projects. In this portfolio I show how to run the apps and reproduce the demo scenarios.",
    learning:
      "I’m learning how to build AI tools (Codex, Claude Code) into my workflow so that they speed up routine work without replacing manual checks of the result.",
    updated: "Updated on December 6, 2026.",
  },
};

type Automation = { intro: string; practice: string; interest: string };

export const automation: Record<Locale, Automation> = {
  ru: {
    intro:
      "Занимаюсь разработкой современных веб-приложений, автоматизацией и созданием AI-инструментов. Работаю преимущественно с JavaScript и Node.js: серверная логика, API-интеграции, Telegram-боты, AI-агенты и веб-интерфейсы.",
    practice:
      "В своих проектах работаю с REST API, базами данных, внешними AI-моделями и различными сервисами. Есть опыт развёртывания на Vercel, Render и VPS: администрирую VPS-серверы, настраиваю приложения для круглосуточной работы (PM2), туннелирование, собственные домены и поддомены, работаю с Cloudflare и OVHcloud.",
    interest:
      "Особенно интересны проекты, где программирование сочетается с автоматизацией и искусственным интеллектом: AI-ассистенты, боты, внутренние инструменты для бизнеса и веб-сервисы.",
  },
  uk: {
    intro:
      "Займаюся розробкою сучасних вебзастосунків, автоматизацією та створенням AI-інструментів. Працюю переважно з JavaScript і Node.js: серверна логіка, API-інтеграції, Telegram-боти, AI-агенти й веб-інтерфейси.",
    practice:
      "У своїх проєктах працюю з REST API, базами даних, зовнішніми AI-моделями та різними сервісами. Маю досвід розгортання на Vercel, Render і VPS: адмініструю VPS-сервери, налаштовую застосунки для цілодобової роботи (PM2), тунелювання, власні домени й піддомени, працюю з Cloudflare та OVHcloud.",
    interest:
      "Особливо цікаві проєкти, де програмування поєднується з автоматизацією та штучним інтелектом: AI-асистенти, боти, внутрішні інструменти для бізнесу й вебсервіси.",
  },
  en: {
    intro:
      "I build modern web applications, automation and AI tools. I work mostly with JavaScript and Node.js: server logic, API integrations, Telegram bots, AI agents and web interfaces.",
    practice:
      "In my projects I work with REST APIs, databases, external AI models and various services. I have deployed to Vercel, Render and VPS: I administer VPS servers, set up apps to run around the clock (PM2), tunneling, custom domains and subdomains, and work with Cloudflare and OVHcloud.",
    interest:
      "I’m especially interested in projects where programming meets automation and artificial intelligence: AI assistants, bots, internal business tools and web services.",
  },
};

export const automationSkills: Record<Locale, ToolGroup[]> = {
  ru: [
    { group: "Язык и платформа", items: ["JavaScript / Node.js", "HTML / CSS"] },
    { group: "Веб и боты", items: ["Next.js и современные веб-интерфейсы", "Telegram Bot API"] },
    {
      group: "Интеграции и AI",
      items: ["REST API и интеграции сторонних сервисов", "AI API и разработка AI-агентов", "Работа с XLSX/Excel из приложений"],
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
      items: ["Администрирование VPS-серверов", "Туннелирование", "Домены и поддомены, DNS-записи", "Cloudflare", "OVHcloud"],
    },
  ],
  uk: [
    { group: "Мова й платформа", items: ["JavaScript / Node.js", "HTML / CSS"] },
    { group: "Веб і боти", items: ["Next.js і сучасні веб-інтерфейси", "Telegram Bot API"] },
    {
      group: "Інтеграції та AI",
      items: ["REST API та інтеграції сторонніх сервісів", "AI API й розробка AI-агентів", "Робота з XLSX/Excel із застосунків"],
    },
    {
      group: "Інфраструктура й практика",
      items: [
        "Git / GitHub",
        "Бази даних",
        "Vercel / Render",
        "PM2 і запуск серверних застосунків 24/7",
        "Налагодження, рефакторинг і покращення наявного коду",
      ],
    },
    {
      group: "Сервери, мережа й DNS",
      items: ["Адміністрування VPS-серверів", "Тунелювання", "Домени й піддомени, DNS-записи", "Cloudflare", "OVHcloud"],
    },
  ],
  en: [
    { group: "Language and platform", items: ["JavaScript / Node.js", "HTML / CSS"] },
    { group: "Web and bots", items: ["Next.js and modern web interfaces", "Telegram Bot API"] },
    {
      group: "Integrations and AI",
      items: ["REST APIs and third-party integrations", "AI APIs and building AI agents", "Working with XLSX/Excel from apps"],
    },
    {
      group: "Infrastructure and practice",
      items: [
        "Git / GitHub",
        "Databases",
        "Vercel / Render",
        "PM2 and running server apps 24/7",
        "Debugging, refactoring and improving existing code",
      ],
    },
    {
      group: "Servers, network and DNS",
      items: ["VPS server administration", "Tunneling", "Domains and subdomains, DNS records", "Cloudflare", "OVHcloud"],
    },
  ],
};

// Same real skills as `skills`/`automationSkills`/`tools` above, regrouped
// by function (not by "frontend vs. practices vs. AI-process") for the
// resume page — a reader scanning a resume looks for "Backend"/"DevOps",
// not the dev-workflow categories the /skills page uses.
type ResumeIcon = "code" | "server" | "bot" | "database" | "deploy" | "network" | "sparkle";
type ResumeSkillGroup = { icon: ResumeIcon; title: string; items: string[] };

export const resumeSkillGroups: Record<Locale, ResumeSkillGroup[]> = {
  ru: [
    { icon: "code", title: "Frontend / Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Адаптивная вёрстка", "Современные интерфейсы"] },
    { icon: "code", title: "Windows и Android", items: ["Electron / NSIS", "Java / Android SDK", "AndroidX / SharedPreferences", "Capacitor", "Сборка EXE и APK"] },
    { icon: "server", title: "Backend", items: ["Node.js", "REST API", "Серверная логика", "Работа с внешними API", "SQLite / PostgreSQL", "Интеграции сервисов"] },
    { icon: "bot", title: "Боты / AI", items: ["Telegram Bot API", "Разработка Telegram-ботов", "AI-агенты", "Интеграция LLM / API", "AI-ассистенты", "Автоматизация задач"] },
    { icon: "database", title: "Данные / Автоматизация", items: ["XLSX / Excel", "Чтение, изменение и создание XLSX-файлов", "ExcelJS", "Базы данных", "Автоматизация обработки данных"] },
    { icon: "deploy", title: "DevOps / Деплой", items: ["Git", "GitHub", "Vercel", "Render", "PM2", "Деплой приложений", "Настройка работы 24/7"] },
    // VPS and "Подключение доменов" used to sit in the DevOps card above; they
    // moved here in their precise form so nothing is listed twice.
    { icon: "network", title: "Серверы / Сеть", items: ["Администрирование VPS-серверов", "Туннелирование", "Домены и поддомены", "DNS-записи", "Cloudflare", "OVHcloud"] },
    { icon: "sparkle", title: "AI Development Tools", items: ["Claude Code", "Codex", "Проектирование архитектуры с AI", "Анализ кода", "Рефакторинг", "Поиск ошибок", "Ускорение разработки"] },
  ],
  uk: [
    { icon: "code", title: "Frontend / Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Адаптивна верстка", "Сучасні інтерфейси"] },
    { icon: "code", title: "Windows і Android", items: ["Electron / NSIS", "Java / Android SDK", "AndroidX / SharedPreferences", "Capacitor", "Збирання EXE та APK"] },
    { icon: "server", title: "Backend", items: ["Node.js", "REST API", "Серверна логіка", "Робота із зовнішніми API", "SQLite / PostgreSQL", "Інтеграції сервісів"] },
    { icon: "bot", title: "Боти / AI", items: ["Telegram Bot API", "Розробка Telegram-ботів", "AI-агенти", "Інтеграція LLM / API", "AI-асистенти", "Автоматизація задач"] },
    { icon: "database", title: "Дані / Автоматизація", items: ["XLSX / Excel", "Читання, зміна й створення XLSX-файлів", "ExcelJS", "Бази даних", "Автоматизація обробки даних"] },
    { icon: "deploy", title: "DevOps / Деплой", items: ["Git", "GitHub", "Vercel", "Render", "PM2", "Деплой застосунків", "Налаштування роботи 24/7"] },
    { icon: "network", title: "Сервери / Мережа", items: ["Адміністрування VPS-серверів", "Тунелювання", "Домени й піддомени", "DNS-записи", "Cloudflare", "OVHcloud"] },
    { icon: "sparkle", title: "AI Development Tools", items: ["Claude Code", "Codex", "Проєктування архітектури з AI", "Аналіз коду", "Рефакторинг", "Пошук помилок", "Пришвидшення розробки"] },
  ],
  en: [
    { icon: "code", title: "Frontend / Web", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Responsive layout", "Modern interfaces"] },
    { icon: "code", title: "Windows and Android", items: ["Electron / NSIS", "Java / Android SDK", "AndroidX / SharedPreferences", "Capacitor", "Building EXE and APK"] },
    { icon: "server", title: "Backend", items: ["Node.js", "REST API", "Server logic", "Working with external APIs", "SQLite / PostgreSQL", "Service integrations"] },
    { icon: "bot", title: "Bots / AI", items: ["Telegram Bot API", "Building Telegram bots", "AI agents", "LLM / API integration", "AI assistants", "Task automation"] },
    { icon: "database", title: "Data / Automation", items: ["XLSX / Excel", "Reading, editing and creating XLSX files", "ExcelJS", "Databases", "Automated data processing"] },
    { icon: "deploy", title: "DevOps / Deployment", items: ["Git", "GitHub", "Vercel", "Render", "PM2", "Deploying apps", "Setting up 24/7 operation"] },
    { icon: "network", title: "Servers / Network", items: ["VPS server administration", "Tunneling", "Domains and subdomains", "DNS records", "Cloudflare", "OVHcloud"] },
    { icon: "sparkle", title: "AI Development Tools", items: ["Claude Code", "Codex", "Designing architecture with AI", "Code analysis", "Refactoring", "Bug hunting", "Faster development"] },
  ],
};

// A real, independently-running project (not a portfolio demo): no local
// screenshot or /demos page exists for it, so it's rendered with its own
// card variant (external-cover) instead of reusing the `projects` shape
// in portfolio.ts, which assumes a real preview image and an on-site demo route.
export type ExternalProject = {
  title: string;
  url: string;
  description: string;
  tags: string[];
  telegram?: { handle: string; url: string };
  cover: "agent" | "chat" | "gateway";
};

export const externalProjects: Record<Locale, ExternalProject[]> = {
  ru: [
    {
      title: "AI_Agent_Artik",
      url: "/projects#ai-agent-artik",
      description:
        "Персональный AI-агент на Node.js, не демонстрация для портфолио. Работает как консольный ассистент, Telegram-бот и веб-интерфейс: роли для обычных, учебных и архитектурных задач, память по чатам в PostgreSQL, поиск и анализ веб-страниц, работа с Excel/CSV — от заказа поставщику до перемещений и отчётов. Для круглосуточного запуска подготовлен PM2-конфиг.",
      tags: ["Node.js", "Telegram-бот", "PostgreSQL"],
      telegram: { handle: "@agent_artik_bot", url: "https://t.me/agent_artik_bot" },
      cover: "agent",
    },
    {
      title: "Искра для идей",
      url: "https://github.com/Artik-HP/Spark-for-ideas-Bot",
      description:
        "Telegram-бот на Node.js для совместного поиска и развития идей. Генерирует варианты с программно выбранной «искрой», ведёт личный банк идей, поддерживает мозговой штурм и творческие приёмы; сохраняет обычный AI-чат с голосом, фото, памятью, userbot и ассистентом черновиков с подтверждением отправки. В проекте также есть закрытый доступ, PostgreSQL-учёт пользователей и AI-лаборатория; модели подключаются через OpenRouter.",
      tags: ["Node.js", "Telegram Bot API", "OpenRouter"],
      telegram: { handle: "@iskra_artik_bot", url: "https://t.me/iskra_artik_bot" },
      cover: "chat",
    },
    {
      title: "PulseDesk",
      url: "https://github.com/Artik-HP/PulseDesk_API_BOT",
      description:
        "Модульный Telegram-бот для контроля сайтов, API и инцидентов. Проверяет доступность, нужный текст и срок TLS-сертификата, открывает инцидент после подтверждённого сбоя, ведёт историю в SQLite, доставляет уведомления с повторными попытками и сообщает о восстановлении. AI-ассистент через OpenRouter разбирает инциденты, проверяет смысл страницы, готовит отчёты и предлагает новые проверки. Рабочий запуск Telegram ещё требует отдельной приёмки с новым токеном; локальная демонстрация использует тестовые данные.",
      tags: ["Node.js", "SQLite", "Telegram Bot API"],
      cover: "gateway",
    },
  ],
  uk: [
    {
      title: "AI_Agent_Artik",
      url: "/projects#ai-agent-artik",
      description:
        "Персональний AI-агент на Node.js, не демонстрація для портфоліо. Працює як консольний асистент, Telegram-бот і веб-інтерфейс: ролі для звичайних, навчальних і архітектурних задач, пам’ять за чатами в PostgreSQL, пошук і аналіз вебсторінок, робота з Excel/CSV — від замовлення постачальнику до переміщень і звітів. Для цілодобового запуску підготовлено PM2-конфіг.",
      tags: ["Node.js", "Telegram-бот", "PostgreSQL"],
      telegram: { handle: "@agent_artik_bot", url: "https://t.me/agent_artik_bot" },
      cover: "agent",
    },
    {
      title: "Іскра для ідей",
      url: "https://github.com/Artik-HP/Spark-for-ideas-Bot",
      description:
        "Telegram-бот на Node.js для спільного пошуку й розвитку ідей. Генерує варіанти з програмно вибраною «іскрою», веде особистий банк ідей, підтримує мозковий штурм і творчі прийоми; зберігає звичайний AI-чат із голосом, фото, пам’яттю, userbot і асистентом чернеток із підтвердженням надсилання. У проєкті також є закритий доступ, облік користувачів у PostgreSQL і AI-лабораторія; моделі підключаються через OpenRouter.",
      tags: ["Node.js", "Telegram Bot API", "OpenRouter"],
      telegram: { handle: "@iskra_artik_bot", url: "https://t.me/iskra_artik_bot" },
      cover: "chat",
    },
    {
      title: "PulseDesk",
      url: "https://github.com/Artik-HP/PulseDesk_API_BOT",
      description:
        "Модульний Telegram-бот для контролю сайтів, API та інцидентів. Перевіряє доступність, потрібний текст і строк TLS-сертифіката, відкриває інцидент після підтвердженого збою, веде історію в SQLite, доставляє сповіщення з повторними спробами й повідомляє про відновлення. AI-асистент через OpenRouter розбирає інциденти, перевіряє зміст сторінки, готує звіти й пропонує нові перевірки. Робочий запуск Telegram ще потребує окремого приймання з новим токеном; локальна демонстрація використовує тестові дані.",
      tags: ["Node.js", "SQLite", "Telegram Bot API"],
      cover: "gateway",
    },
  ],
  en: [
    {
      title: "AI_Agent_Artik",
      url: "/projects#ai-agent-artik",
      description:
        "A personal AI agent on Node.js, not a portfolio demo. It works as a console assistant, a Telegram bot and a web interface: roles for everyday, study and architecture tasks, per-chat memory in PostgreSQL, web page search and analysis, Excel/CSV work — from supplier orders to transfers and reports. A PM2 config is prepared for running it around the clock.",
      tags: ["Node.js", "Telegram bot", "PostgreSQL"],
      telegram: { handle: "@agent_artik_bot", url: "https://t.me/agent_artik_bot" },
      cover: "agent",
    },
    {
      title: "Iskra for Ideas",
      url: "https://github.com/Artik-HP/Spark-for-ideas-Bot",
      description:
        "A Node.js Telegram bot for finding and developing ideas together. It generates options with a programmatically chosen “spark”, keeps a personal idea bank, supports brainstorming and creative techniques, and keeps a regular AI chat with voice, photos, memory, a userbot and a draft assistant that asks before sending. The project also has restricted access, user records in PostgreSQL and an AI lab; models are connected through OpenRouter.",
      tags: ["Node.js", "Telegram Bot API", "OpenRouter"],
      telegram: { handle: "@iskra_artik_bot", url: "https://t.me/iskra_artik_bot" },
      cover: "chat",
    },
    {
      title: "PulseDesk",
      url: "https://github.com/Artik-HP/PulseDesk_API_BOT",
      description:
        "A modular Telegram bot for monitoring websites, APIs and incidents. It checks availability, expected text and TLS certificate expiry, opens an incident after a confirmed failure, keeps history in SQLite, delivers notifications with retries and reports recovery. An AI assistant via OpenRouter analyzes incidents, checks what a page means, prepares reports and suggests new checks. Running it in production on Telegram still needs a separate acceptance with a new token; the local demo uses test data.",
      tags: ["Node.js", "SQLite", "Telegram Bot API"],
      cover: "gateway",
    },
  ],
};

// The three local demo apps (cleaning/furniture/requests) that used to live
// here were removed at the owner's request in favor of the real external
// projects above — see docs/progress.md for why and what that touched.
