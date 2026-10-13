// Single list of every page on the site: title, section and a one-line
// summary of what's actually on it. Used by the command palette, the
// "skills & practice" sub-navigation and — most importantly — by the AI chat,
// which gets this map in its instructions so it can point visitors to the
// right page. When a page is added or its content changes, update it here.
//
// `section` groups pages for the palette, the sub-navigation and the bot.
// (Fonts are per page, keyed off <main data-page="…"> — see src/app/fonts.ts.)

export type SiteSection = "portfolio" | "practice" | "resume" | "service";

export interface SitePage {
  href: string;
  title: string;
  section: SiteSection;
  summary: string;
}

export const siteSections: Record<SiteSection, string> = {
  portfolio: "Портфолио",
  practice: "Навыки и практика",
  resume: "Резюме",
  service: "Служебное",
};

export const sitePages: SitePage[] = [
  {
    href: "/",
    title: "Главная",
    section: "portfolio",
    summary:
      "Первый экран с предложением, три реальных проекта с GitHub, услуги, подход к работе, блок про AI и контакты.",
  },
  {
    href: "/about",
    title: "О себе",
    section: "portfolio",
    summary: "Кто такой Artem, чем занимается, навыки и языки.",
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
    href: "/resume",
    title: "Резюме",
    section: "resume",
    summary:
      "Полное резюме прямо на сайте: о себе, навыки по группам, путь, проекты, языки и контакты; страницу можно сохранить в PDF через печать.",
  },
  {
    href: "/contact",
    title: "Контакты",
    section: "portfolio",
    summary:
      "Телефон, email (с кнопкой копирования), GitHub и Freelancehunt. Формы заявки на сайте нет — писать или звонить напрямую.",
  },
  {
    href: "/skills",
    title: "Навыки",
    section: "practice",
    summary:
      "Навыки в деле: где каждый навык реально применён (задачи в открытых проектах и в коде этого сайта), фильтр по областям и проектам, матрица навык × проект, зависимости из package.json.",
  },
  {
    href: "/automation",
    title: "Автоматизация и AI",
    section: "practice",
    summary:
      "Node.js, Telegram-боты, AI-агенты, интеграции API, работа с Excel, деплой на Vercel/Render/VPS и PM2.",
  },
  {
    href: "/stack",
    title: "Карта стека",
    section: "practice",
    summary: "Технологии этого сайта в виде карты связей вокруг Next.js.",
  },
  {
    href: "/tools",
    title: "Инструменты",
    section: "practice",
    summary: "Чем реально пользуется в работе: Git/GitHub/Vercel, npm/Turbopack/Playwright, Codex/Claude Code.",
  },
  {
    href: "/experience",
    title: "Опыт",
    section: "practice",
    summary: "Как пришёл к разработке — без выдуманных компаний и дат.",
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
    href: "/now",
    title: "Сейчас",
    section: "practice",
    summary: "Текущий фокус и то, что изучает прямо сейчас.",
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
      "Какие данные затрагивает сайт: чат с ИИ через OpenRouter, Vercel Analytics без cookie, технические логи хостинга; заявки не собираются.",
  },
];

export function findSitePage(href: string): SitePage | undefined {
  return sitePages.find((p) => p.href === href);
}
