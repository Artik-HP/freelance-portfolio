import type { Locale } from "@/i18n/config";

// Single list of every page on the site: title, section and a one-line
// summary of what's actually on it. Used by the command palette, the
// "skills & practice" sub-navigation and — most importantly — by the AI chat,
// which gets this map in its instructions so it can point visitors to the
// right page. When a page is added or its content changes, update it here,
// in all three languages.
//
// `href` is the address without a language prefix; links add /uk or /en
// themselves (src/components/locale-link.tsx).
// `section` groups pages for the palette, the sub-navigation and the bot.
// (Fonts are per page, keyed off <main data-page="…"> — see src/app/[lang]/fonts.ts.)
//
// v2 (2026-12): /stack and /tools were merged into /skills, /experience and
// /now into /about, /contact and /estimate into /order (next.config.ts
// redirects the old addresses).

export type SiteSection = "portfolio" | "practice" | "resume" | "service";

export interface SitePage {
  href: string;
  title: string;
  section: SiteSection;
  summary: string;
}

export const siteSections: Record<Locale, Record<SiteSection, string>> = {
  ru: { portfolio: "Портфолио", practice: "Навыки и практика", resume: "Резюме", service: "Служебное" },
  uk: { portfolio: "Портфоліо", practice: "Навички й практика", resume: "Резюме", service: "Службове" },
  en: { portfolio: "Portfolio", practice: "Skills and practice", resume: "Resume", service: "Service" },
};

export const sitePagesByLocale: Record<Locale, SitePage[]> = {
  ru: [
    {
      href: "/",
      title: "Главная",
      section: "portfolio",
      summary:
        "Профиль Артёма Чайковского, избранные приложения и боты, навыки на примерах проектов, ссылки на резюме, GitHub и заказ.",
    },
    {
      href: "/programs",
      title: "Мои программы",
      section: "portfolio",
      summary:
        "Все программы, боты и сайты Артёма Чайковского. Каталог сам собирается из GitHub (аккаунт Artik-HP): публичные репозитории, актуальные версии, история релизов, установочные файлы для Windows и Android с размерами и числом скачиваний, поиск, фильтры и статистика. У каждого проекта своя страница /programs/<имя репозитория>.",
    },
    {
      href: "/projects",
      title: "Проекты и загрузки",
      section: "portfolio",
      summary:
        "Подробные карточки избранных проектов: Windows и Android, Telegram-боты (в том числе веб-версия AI Agent Artik на agent.orfexa.com), мониторинг и веб. Описание, стек, загрузки, демо и условия доступа.",
    },
    {
      href: "/about",
      title: "Обо мне",
      section: "portfolio",
      summary:
        "Кто такой Артём Чайковский, чем занимается, навыки и языки, путь в разработке без выдуманных компаний и дат, текущий фокус и инструменты.",
    },
    {
      href: "/services",
      title: "Услуги",
      section: "portfolio",
      summary:
        "Три направления работы с подробностями: лендинги и сайты услуг, каталоги и интерфейсы, доработка существующих сайтов.",
    },
    {
      href: "/process",
      title: "Процесс работы",
      section: "portfolio",
      summary:
        "Три этапа сотрудничества: обсуждаем задачу, собираем и показываем рабочую версию, проверяем и запускаем.",
    },
    {
      href: "/order",
      title: "Заказать проект",
      section: "portfolio",
      summary:
        "Одна страница для начала работы, три вкладки: форма заявки (уходит Артёму в Telegram, сайт её не хранит), расчёт стоимости с ИИ-ассистентом (он уточняет задачу и собирает описание, но не называет цен и сроков) и прямые контакты — телефон, email, GitHub, Freelancehunt.",
    },
    {
      href: "/demo",
      title: "Демонстрация",
      section: "portfolio",
      summary:
        "Три коротких ролика-сценария на тестовых данных: Excel-агент, Telegram-бот и AI-ассистент. Это не записи рабочих систем клиентов.",
    },
    {
      href: "/resume",
      title: "Резюме",
      section: "resume",
      summary:
        "Полное резюме прямо на сайте: о себе, навыки по группам (в том числе серверы и сеть: VPS, туннелирование, поддомены, Cloudflare, OVHcloud), путь, проекты, языки и контакты; страницу можно сохранить в PDF через печать.",
    },
    {
      href: "/skills",
      title: "Навыки и стек",
      section: "practice",
      summary:
        "Где применены Electron, Java, Capacitor, веб-технологии, Telegram и работа с данными: фильтры по областям и проектам, ссылки на кейсы и код, таблица навыков, карта стека этого сайта и инструменты, которыми реально пользуется.",
    },
    {
      href: "/automation",
      title: "Автоматизация и AI",
      section: "practice",
      summary:
        "Node.js, Telegram-боты, AI-агенты, интеграции API, работа с Excel, деплой на Vercel и Render, PM2, администрирование VPS-серверов, туннелирование, домены и поддомены, Cloudflare и OVHcloud.",
    },
    {
      href: "/ai-lab",
      title: "AI Lab",
      section: "practice",
      summary:
        "Как AI-инструменты встроены в работу (цикл: задача → промпт → черновик → ручная проверка) и честно про этот чат.",
    },
    {
      href: "/playground",
      title: "Песочница",
      section: "practice",
      summary:
        "Живые UI-эксперименты: магнитная кнопка, свечение за курсором, 3D-наклон карточки, генератор CSS-градиента.",
    },
    {
      href: "/code",
      title: "Код",
      section: "practice",
      summary:
        "Два настоящих фрагмента кода этого сайта с объяснением: плавное свечение за курсором и исправление пустых ответов AI-чата.",
    },
    {
      href: "/shop",
      title: "Магазин (демо)",
      section: "practice",
      summary:
        "Демонстрационный интернет-магазин косметики вымышленного бренда Lumora: 30 товаров в 6 категориях, поиск и фильтры в каталоге, карточки товаров с галереей из трёх 3D-картинок (рендеры сделаны кодом, не фото) — показывает работу с App Router, динамическими маршрутами и generateStaticParams. Не настоящий магазин: без корзины, оформления заказа и оплаты.",
    },
    {
      href: "/privacy",
      title: "Политика конфиденциальности",
      section: "service",
      summary:
        "Какие данные затрагивает сайт: заявки (уходят владельцу в Telegram и на сайте не хранятся), чат и ИИ-расчёт через OpenRouter, аккаунты, Vercel Analytics без cookie, технические логи хостинга.",
    },
  ],
  uk: [
    {
      href: "/",
      title: "Головна",
      section: "portfolio",
      summary:
        "Профіль Артема Чайковського, вибрані застосунки й боти, навички на прикладах проєктів, посилання на резюме, GitHub і замовлення.",
    },
    {
      href: "/programs",
      title: "Мої програми",
      section: "portfolio",
      summary:
        "Усі програми, боти й сайти Артема Чайковського. Каталог сам збирається з GitHub (акаунт Artik-HP): публічні репозиторії, актуальні версії, історія релізів, інсталяційні файли для Windows і Android з розмірами та кількістю завантажень, пошук, фільтри й статистика. У кожного проєкту своя сторінка /programs/<ім’я репозиторію>.",
    },
    {
      href: "/projects",
      title: "Проєкти й завантаження",
      section: "portfolio",
      summary:
        "Детальні картки вибраних проєктів: Windows і Android, Telegram-боти (зокрема веб-версія AI Agent Artik на agent.orfexa.com), моніторинг і веб. Опис, стек, завантаження, демо й умови доступу.",
    },
    {
      href: "/about",
      title: "Про мене",
      section: "portfolio",
      summary:
        "Хто такий Артем Чайковський, чим займається, навички й мови, шлях у розробці без вигаданих компаній і дат, поточний фокус та інструменти.",
    },
    {
      href: "/services",
      title: "Послуги",
      section: "portfolio",
      summary:
        "Три напрями роботи з подробицями: лендинги й сайти послуг, каталоги та інтерфейси, доопрацювання наявних сайтів.",
    },
    {
      href: "/process",
      title: "Процес роботи",
      section: "portfolio",
      summary:
        "Три етапи співпраці: обговорюємо задачу, збираємо й показуємо робочу версію, перевіряємо й запускаємо.",
    },
    {
      href: "/order",
      title: "Замовити проєкт",
      section: "portfolio",
      summary:
        "Одна сторінка, щоб почати роботу, три вкладки: форма заявки (надходить Артему в Telegram, сайт її не зберігає), розрахунок вартості з ШІ-асистентом (він уточнює задачу й збирає опис, але не називає цін і строків) і прямі контакти — телефон, email, GitHub, Freelancehunt.",
    },
    {
      href: "/demo",
      title: "Демонстрація",
      section: "portfolio",
      summary:
        "Три короткі ролики-сценарії на тестових даних: Excel-агент, Telegram-бот і AI-асистент. Це не записи робочих систем клієнтів.",
    },
    {
      href: "/resume",
      title: "Резюме",
      section: "resume",
      summary:
        "Повне резюме прямо на сайті: про себе, навички за групами (зокрема сервери й мережа: VPS, тунелювання, піддомени, Cloudflare, OVHcloud), шлях, проєкти, мови й контакти; сторінку можна зберегти в PDF через друк.",
    },
    {
      href: "/skills",
      title: "Навички та стек",
      section: "practice",
      summary:
        "Де застосовано Electron, Java, Capacitor, веб-технології, Telegram і роботу з даними: фільтри за напрямами й проєктами, посилання на кейси й код, таблиця навичок, карта стеку цього сайту та інструменти, якими справді користується.",
    },
    {
      href: "/automation",
      title: "Автоматизація та AI",
      section: "practice",
      summary:
        "Node.js, Telegram-боти, AI-агенти, інтеграції API, робота з Excel, деплой на Vercel і Render, PM2, адміністрування VPS-серверів, тунелювання, домени й піддомени, Cloudflare та OVHcloud.",
    },
    {
      href: "/ai-lab",
      title: "AI Lab",
      section: "practice",
      summary:
        "Як AI-інструменти вбудовані в роботу (цикл: задача → промпт → чернетка → ручна перевірка) і чесно про цей чат.",
    },
    {
      href: "/playground",
      title: "Пісочниця",
      section: "practice",
      summary:
        "Живі UI-експерименти: магнітна кнопка, світіння за курсором, 3D-нахил картки, генератор CSS-градієнта.",
    },
    {
      href: "/code",
      title: "Код",
      section: "practice",
      summary:
        "Два справжні фрагменти коду цього сайту з поясненням: плавне світіння за курсором і виправлення порожніх відповідей AI-чату.",
    },
    {
      href: "/shop",
      title: "Магазин (демо)",
      section: "practice",
      summary:
        "Демонстраційний інтернет-магазин косметики вигаданого бренду Lumora: 30 товарів у 6 категоріях, пошук і фільтри в каталозі, картки товарів із галереєю з трьох 3D-зображень (рендери зроблено кодом, не фото) — показує роботу з App Router, динамічними маршрутами й generateStaticParams. Не справжній магазин: без кошика, оформлення замовлення й оплати.",
    },
    {
      href: "/privacy",
      title: "Політика конфіденційності",
      section: "service",
      summary:
        "Яких даних торкається сайт: заявки (надходять власнику в Telegram і на сайті не зберігаються), чат і ШІ-розрахунок через OpenRouter, акаунти, Vercel Analytics без cookie, технічні логи хостингу.",
    },
  ],
  en: [
    {
      href: "/",
      title: "Home",
      section: "portfolio",
      summary:
        "Artem Chaikovskyi’s profile, featured apps and bots, skills shown through projects, links to the resume, GitHub and ordering.",
    },
    {
      href: "/programs",
      title: "My programs",
      section: "portfolio",
      summary:
        "All programs, bots and websites made by Artem Chaikovskyi. The catalog builds itself from GitHub (account Artik-HP): public repositories, current versions, release history, installers for Windows and Android with sizes and download counts, search, filters and statistics. Each project has its own page /programs/<repository name>.",
    },
    {
      href: "/projects",
      title: "Projects and downloads",
      section: "portfolio",
      summary:
        "Detailed cards of featured projects: Windows and Android, Telegram bots (including the AI Agent Artik web version at agent.orfexa.com), monitoring and web. Description, stack, downloads, demos and access conditions.",
    },
    {
      href: "/about",
      title: "About",
      section: "portfolio",
      summary:
        "Who Artem Chaikovskyi is, what he does, skills and languages, his path in development without invented companies or dates, current focus and tools.",
    },
    {
      href: "/services",
      title: "Services",
      section: "portfolio",
      summary:
        "Three lines of work in detail: landing pages and service websites, catalogs and interfaces, improving existing websites.",
    },
    {
      href: "/process",
      title: "How I work",
      section: "portfolio",
      summary:
        "Three stages of working together: we discuss the task, I build and show a working version, we test and launch.",
    },
    {
      href: "/order",
      title: "Order a project",
      section: "portfolio",
      summary:
        "One page to get started, with three tabs: an order form (sent to Artem in Telegram, the site does not store it), a cost estimate with an AI assistant (it clarifies the task and drafts a description but never names prices or deadlines) and direct contacts — phone, email, GitHub, Freelancehunt.",
    },
    {
      href: "/demo",
      title: "Demo",
      section: "portfolio",
      summary:
        "Three short scenario videos on test data: an Excel agent, a Telegram bot and an AI assistant. They are not recordings of clients’ production systems.",
    },
    {
      href: "/resume",
      title: "Resume",
      section: "resume",
      summary:
        "The full resume right on the site: about, skills by group (including servers and network: VPS, tunneling, subdomains, Cloudflare, OVHcloud), path, projects, languages and contacts; the page can be saved as PDF via print.",
    },
    {
      href: "/skills",
      title: "Skills and stack",
      section: "practice",
      summary:
        "Where Electron, Java, Capacitor, web technologies, Telegram and data work were applied: filters by area and project, links to cases and code, a skills table, a stack map of this site and the tools he actually uses.",
    },
    {
      href: "/automation",
      title: "Automation and AI",
      section: "practice",
      summary:
        "Node.js, Telegram bots, AI agents, API integrations, Excel work, deployment to Vercel and Render, PM2, VPS server administration, tunneling, domains and subdomains, Cloudflare and OVHcloud.",
    },
    {
      href: "/ai-lab",
      title: "AI Lab",
      section: "practice",
      summary:
        "How AI tools are built into the work (loop: task → prompt → draft → manual check) and an honest note about this chat.",
    },
    {
      href: "/playground",
      title: "Playground",
      section: "practice",
      summary:
        "Live UI experiments: a magnetic button, a cursor glow, a 3D card tilt, a CSS gradient generator.",
    },
    {
      href: "/code",
      title: "Code",
      section: "practice",
      summary:
        "Two real code fragments from this site with explanations: a smooth cursor glow and a fix for empty AI chat replies.",
    },
    {
      href: "/shop",
      title: "Shop (demo)",
      section: "practice",
      summary:
        "A demo online cosmetics shop for the fictional brand Lumora: 30 products in 6 categories, catalog search and filters, product pages with a gallery of three 3D images (rendered by code, not photos) — shows App Router, dynamic routes and generateStaticParams. Not a real shop: no cart, checkout or payment.",
    },
    {
      href: "/privacy",
      title: "Privacy policy",
      section: "service",
      summary:
        "What data the site touches: orders (sent to the owner in Telegram and not stored on the site), the chat and AI estimate via OpenRouter, accounts, cookie-free Vercel Analytics, technical hosting logs.",
    },
  ],
};

/** Russian list, for code that predates the languages (AI chat instructions). */
export const sitePages = sitePagesByLocale.ru;

export function findSitePage(href: string, locale: Locale = "ru"): SitePage | undefined {
  return sitePagesByLocale[locale].find((p) => p.href === href);
}
