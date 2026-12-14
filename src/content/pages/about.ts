import type { Locale } from "@/i18n/config";

// Texts of /about. Since v2 the page also holds the former /experience
// ("how I got here") and /now ("what I'm doing now") sections.

const ru = {
  metaTitle: "Обо мне",
  metaDescription:
    "Артём Чайковский (Artik-HP) разрабатывает приложения для Windows и Android, Telegram-ботов и веб-инструменты. Путь, текущий фокус, навыки и языки.",
  eyebrow: "ОБО МНЕ",
  hello: (name: string) => `Привет, я ${name}.`,
  whatTitle: "Чем занимаюсь",
  skillsTitle: "Навыки",
  skillsLink: "Навыки на примерах проектов ↗",
  languagesTitle: "Языки",
  pathTitle: "Как я к этому пришёл",
  pathLead: "Без выдуманных компаний и дат — только то, что реально сделано и проверено.",
  nowTitle: "Чем занят сейчас",
  nowWork: "В работе",
  nowLearning: "Изучаю",
  resume: "Смотреть резюме ↗",
  github: "Реальные проекты на GitHub ↗",
  contact: "Заказать проект ↗",
};

export type AboutCopy = typeof ru;

const uk: AboutCopy = {
  metaTitle: "Про мене",
  metaDescription:
    "Артем Чайковський (Artik-HP) розробляє застосунки для Windows і Android, Telegram-ботів і веб-інструменти. Шлях, поточний фокус, навички й мови.",
  eyebrow: "ПРО МЕНЕ",
  hello: (name) => `Привіт, я ${name}.`,
  whatTitle: "Чим займаюся",
  skillsTitle: "Навички",
  skillsLink: "Навички на прикладах проєктів ↗",
  languagesTitle: "Мови",
  pathTitle: "Як я до цього прийшов",
  pathLead: "Без вигаданих компаній і дат — лише те, що справді зроблено й перевірено.",
  nowTitle: "Чим зайнятий зараз",
  nowWork: "У роботі",
  nowLearning: "Вивчаю",
  resume: "Переглянути резюме ↗",
  github: "Реальні проєкти на GitHub ↗",
  contact: "Замовити проєкт ↗",
};

const en: AboutCopy = {
  metaTitle: "About",
  metaDescription:
    "Artem Chaikovskyi (Artik-HP) builds Windows and Android apps, Telegram bots and web tools. His path, current focus, skills and languages.",
  eyebrow: "ABOUT",
  hello: (name) => `Hi, I’m ${name}.`,
  whatTitle: "What I do",
  skillsTitle: "Skills",
  skillsLink: "Skills shown through projects ↗",
  languagesTitle: "Languages",
  pathTitle: "How I got here",
  pathLead: "No invented companies or dates — only what was actually built and tested.",
  nowTitle: "What I’m doing now",
  nowWork: "Working on",
  nowLearning: "Learning",
  resume: "View the resume ↗",
  github: "Real projects on GitHub ↗",
  contact: "Order a project ↗",
};

export const aboutCopy: Record<Locale, AboutCopy> = { ru, uk, en };
