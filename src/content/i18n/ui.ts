import type { Locale } from "@/i18n/config";

// Interface strings shared by every page: header, footer, account menu,
// command palette, 404 and site-wide metadata. Page texts live next to the
// rest of the content in src/content; this file is only the "chrome".
//
// The Russian dictionary is the reference shape: the other languages must
// have exactly the same keys (TypeScript checks it through `UiDictionary`).
// It is small on purpose — client components import all three languages.

const ru = {
  owner: {
    name: "Артём Чайковский",
    /** Shown after the name in the header wordmark. */
    role: "Портфолио",
    title: "Веб-разработчик",
  },
  meta: {
    defaultTitle: "Артём Чайковский (Artik-HP) — приложения, боты и сайты",
    description:
      "Портфолио Артёма Чайковского (Artik-HP): приложения для Windows и Android, Telegram-боты, AI-интеграции и веб. Проекты, загрузки, навыки и резюме.",
  },
  header: {
    home: "Главная",
    nav: "Основная навигация",
    programs: "Мои программы",
    projects: "Проекты",
    about: "Обо мне",
    skills: "Навыки",
    resume: "Резюме",
    order: "Заказать проект",
    login: "Войти",
    language: "Язык",
    languageNav: "Язык сайта",
  },
  account: {
    fallback: "Аккаунт",
    profile: "Профиль",
    logout: "Выйти",
  },
  footer: {
    portfolio: "Портфолио",
    home: "Главная",
    programs: "Мои программы",
    projects: "Проекты и загрузки",
    about: "Обо мне",
    services: "Услуги",
    process: "Процесс работы",
    demo: "Демонстрация",
    resume: "Резюме",
    practice: "Навыки и практика",
    skills: "Навыки и стек",
    automation: "Автоматизация и AI",
    playground: "Песочница",
    code: "Код",
    shop: "Магазин (демо)",
    projectsColumn: "Проекты",
    contacts: "Контакты",
    order: "Заказать разработку",
    estimate: "Рассчитать стоимость",
    direct: "Связаться напрямую",
    privacy: "Политика конфиденциальности",
    motto: "Продумано. Сделано. Проверено.",
    resumeLink: "Резюме ↗",
  },
  palette: {
    open: "Открыть командную палитру",
    trigger: "Поиск по сайту",
    dialog: "Быстрая навигация по сайту",
    placeholder: "Куда перейти?",
    input: "Поиск по страницам сайта",
    empty: "Ничего не найдено",
    project: "Проект: ",
    hintMove: "↑↓ навигация",
    hintOpen: "Enter открыть",
    hintClose: "Esc закрыть",
  },
  notFound: {
    title: "Страница не найдена",
    lead: "Возможно, адрес изменился.",
    home: "На главную ↗",
  },
};

export type UiDictionary = typeof ru;

const uk: UiDictionary = {
  owner: {
    name: "Артем Чайковський",
    role: "Портфоліо",
    title: "Веб-розробник",
  },
  meta: {
    defaultTitle: "Артем Чайковський (Artik-HP) — застосунки, боти й сайти",
    description:
      "Портфоліо Артема Чайковського (Artik-HP): застосунки для Windows і Android, Telegram-боти, AI-інтеграції та веб. Проєкти, завантаження, навички й резюме.",
  },
  header: {
    home: "Головна",
    nav: "Основна навігація",
    programs: "Мої програми",
    projects: "Проєкти",
    about: "Про мене",
    skills: "Навички",
    resume: "Резюме",
    order: "Замовити проєкт",
    login: "Увійти",
    language: "Мова",
    languageNav: "Мова сайту",
  },
  account: {
    fallback: "Акаунт",
    profile: "Профіль",
    logout: "Вийти",
  },
  footer: {
    portfolio: "Портфоліо",
    home: "Головна",
    programs: "Мої програми",
    projects: "Проєкти й завантаження",
    about: "Про мене",
    services: "Послуги",
    process: "Процес роботи",
    demo: "Демонстрація",
    resume: "Резюме",
    practice: "Навички й практика",
    skills: "Навички та стек",
    automation: "Автоматизація та AI",
    playground: "Пісочниця",
    code: "Код",
    shop: "Магазин (демо)",
    projectsColumn: "Проєкти",
    contacts: "Контакти",
    order: "Замовити розробку",
    estimate: "Розрахувати вартість",
    direct: "Зв’язатися напряму",
    privacy: "Політика конфіденційності",
    motto: "Продумано. Зроблено. Перевірено.",
    resumeLink: "Резюме ↗",
  },
  palette: {
    open: "Відкрити командну палітру",
    trigger: "Пошук по сайту",
    dialog: "Швидка навігація сайтом",
    placeholder: "Куди перейти?",
    input: "Пошук сторінками сайту",
    empty: "Нічого не знайдено",
    project: "Проєкт: ",
    hintMove: "↑↓ навігація",
    hintOpen: "Enter відкрити",
    hintClose: "Esc закрити",
  },
  notFound: {
    title: "Сторінку не знайдено",
    lead: "Можливо, адреса змінилася.",
    home: "На головну ↗",
  },
};

const en: UiDictionary = {
  owner: {
    name: "Artem Chaikovskyi",
    role: "Portfolio",
    title: "Web developer",
  },
  meta: {
    defaultTitle: "Artem Chaikovskyi (Artik-HP) — apps, bots and websites",
    description:
      "Portfolio of Artem Chaikovskyi (Artik-HP): Windows and Android apps, Telegram bots, AI integrations and web. Projects, downloads, skills and resume.",
  },
  header: {
    home: "Home",
    nav: "Main navigation",
    programs: "My programs",
    projects: "Projects",
    about: "About",
    skills: "Skills",
    resume: "Resume",
    order: "Order a project",
    login: "Sign in",
    language: "Language",
    languageNav: "Site language",
  },
  account: {
    fallback: "Account",
    profile: "Profile",
    logout: "Sign out",
  },
  footer: {
    portfolio: "Portfolio",
    home: "Home",
    programs: "My programs",
    projects: "Projects and downloads",
    about: "About",
    services: "Services",
    process: "How I work",
    demo: "Demo",
    resume: "Resume",
    practice: "Skills and practice",
    skills: "Skills and stack",
    automation: "Automation and AI",
    playground: "Playground",
    code: "Code",
    shop: "Shop (demo)",
    projectsColumn: "Projects",
    contacts: "Contacts",
    order: "Order development",
    estimate: "Estimate the cost",
    direct: "Contact directly",
    privacy: "Privacy policy",
    motto: "Thought through. Built. Tested.",
    resumeLink: "Resume ↗",
  },
  palette: {
    open: "Open the command palette",
    trigger: "Search the site",
    dialog: "Quick site navigation",
    placeholder: "Where to?",
    input: "Search site pages",
    empty: "Nothing found",
    project: "Project: ",
    hintMove: "↑↓ move",
    hintOpen: "Enter open",
    hintClose: "Esc close",
  },
  notFound: {
    title: "Page not found",
    lead: "The address may have changed.",
    home: "Back to home ↗",
  },
};

export const ui: Record<Locale, UiDictionary> = { ru, uk, en };
