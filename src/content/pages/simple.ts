import type { Locale } from "@/i18n/config";

// Page texts of /services, /process and /automation. Their lists (services,
// steps, skill groups) live in src/content/profile.ts.

const ru = {
  services: {
    metaTitle: "Услуги",
    metaDescription: "Лендинги и сайты услуг, каталоги и интерфейсы, доработка существующих сайтов.",
    eyebrow: "ЧЕМ МОГУ ПОМОЧЬ",
    title: "Услуги",
    lead: "Три направления работы — от первой страницы до рабочего инструмента с данными.",
    process: "Как проходит работа ↗",
    discuss: "Обсудить задачу ↗",
  },
  process: {
    metaTitle: "Процесс работы",
    metaDescription: "Как проходит работа над сайтом: от обсуждения задачи до публикации.",
    eyebrow: "КАК ЭТО РАБОТАЕТ",
    title: "Процесс работы",
    lead: "Три этапа — без скрытых шагов и неожиданностей на финише.",
    discuss: "Обсудить проект ↗",
    services: "Смотреть услуги ↗",
  },
  automation: {
    metaTitle: "Автоматизация и AI",
    metaDescription: "Node.js, Telegram-боты, AI-агенты и автоматизация — направление навыков помимо фронтенда.",
    eyebrow: "NODE.JS / БОТЫ / AI-АГЕНТЫ",
    title: "Автоматизация и AI",
    aiTools:
      "AI-инструменты разработки (Claude Code, Codex) — тоже часть процесса на этой стороне; честный разбор того, как именно, — на странице",
    skills: "Навыки и стек ↗",
    tools: "Инструменты ↗",
  },
};

export type SimpleCopy = typeof ru;

const uk: SimpleCopy = {
  services: {
    metaTitle: "Послуги",
    metaDescription: "Лендинги й сайти послуг, каталоги та інтерфейси, доопрацювання наявних сайтів.",
    eyebrow: "ЧИМ МОЖУ ДОПОМОГТИ",
    title: "Послуги",
    lead: "Три напрями роботи — від першої сторінки до робочого інструмента з даними.",
    process: "Як відбувається робота ↗",
    discuss: "Обговорити задачу ↗",
  },
  process: {
    metaTitle: "Процес роботи",
    metaDescription: "Як відбувається робота над сайтом: від обговорення задачі до публікації.",
    eyebrow: "ЯК ЦЕ ПРАЦЮЄ",
    title: "Процес роботи",
    lead: "Три етапи — без прихованих кроків і несподіванок наприкінці.",
    discuss: "Обговорити проєкт ↗",
    services: "Переглянути послуги ↗",
  },
  automation: {
    metaTitle: "Автоматизація та AI",
    metaDescription: "Node.js, Telegram-боти, AI-агенти й автоматизація — напрям навичок окрім фронтенду.",
    eyebrow: "NODE.JS / БОТИ / AI-АГЕНТИ",
    title: "Автоматизація та AI",
    aiTools:
      "AI-інструменти розробки (Claude Code, Codex) — теж частина процесу на цьому боці; чесний розбір того, як саме, — на сторінці",
    skills: "Навички та стек ↗",
    tools: "Інструменти ↗",
  },
};

const en: SimpleCopy = {
  services: {
    metaTitle: "Services",
    metaDescription: "Landing pages and service websites, catalogs and interfaces, improvements to existing sites.",
    eyebrow: "HOW I CAN HELP",
    title: "Services",
    lead: "Three lines of work — from a first page to a working tool with data.",
    process: "How the work goes ↗",
    discuss: "Discuss a task ↗",
  },
  process: {
    metaTitle: "How the work goes",
    metaDescription: "How work on a website goes: from discussing the task to publishing.",
    eyebrow: "HOW IT WORKS",
    title: "How the work goes",
    lead: "Three stages — no hidden steps and no surprises at the finish.",
    discuss: "Discuss a project ↗",
    services: "See the services ↗",
  },
  automation: {
    metaTitle: "Automation and AI",
    metaDescription: "Node.js, Telegram bots, AI agents and automation — the skill set beyond the frontend.",
    eyebrow: "NODE.JS / BOTS / AI AGENTS",
    title: "Automation and AI",
    aiTools:
      "AI development tools (Claude Code, Codex) are part of the process on this side too; for an honest account of how exactly, see",
    skills: "Skills and stack ↗",
    tools: "Tools ↗",
  },
};

export const simpleCopy: Record<Locale, SimpleCopy> = { ru, uk, en };
