import type { Locale } from "@/i18n/config";

// Texts of /resume. Skills, path and languages live in src/content/profile.ts,
// projects in src/content/portfolio.ts.

const ru = {
  metaTitle: "Резюме",
  metaDescription:
    "Полное резюме прямо на сайте: навыки, путь, реальные проекты и контакты — без необходимости что-либо скачивать.",
  eyebrow: "РЕЗЮМЕ",
  lead: "Приложения для Windows и Android, Telegram-боты, автоматизация и веб-разработка.",
  about: "Обо мне",
  skills: "Что я умею",
  path: "Как я к этому пришёл",
  projects: "Проекты",
  languages: "Языки",
  contacts: "Контакты",
  saveTitle: "Хотите сохранить резюме?",
  saveText:
    "Вся информация выше уже на сайте — скачивать ничего не нужно. Если удобнее иметь файл под рукой, ниже можно сохранить эту страницу как PDF.",
  print: "Скачать резюме PDF",
};

export type ResumeCopy = typeof ru;

const uk: ResumeCopy = {
  metaTitle: "Резюме",
  metaDescription:
    "Повне резюме просто на сайті: навички, шлях, реальні проєкти й контакти — без потреби щось завантажувати.",
  eyebrow: "РЕЗЮМЕ",
  lead: "Застосунки для Windows і Android, Telegram-боти, автоматизація та веброзробка.",
  about: "Про мене",
  skills: "Що я вмію",
  path: "Як я до цього прийшов",
  projects: "Проєкти",
  languages: "Мови",
  contacts: "Контакти",
  saveTitle: "Хочете зберегти резюме?",
  saveText:
    "Уся інформація вище вже на сайті — нічого завантажувати не потрібно. Якщо зручніше мати файл під рукою, нижче можна зберегти цю сторінку як PDF.",
  print: "Завантажити резюме PDF",
};

const en: ResumeCopy = {
  metaTitle: "Resume",
  metaDescription:
    "The full resume right on the site: skills, path, real projects and contacts — nothing to download.",
  eyebrow: "RESUME",
  lead: "Windows and Android apps, Telegram bots, automation and web development.",
  about: "About me",
  skills: "What I can do",
  path: "How I got here",
  projects: "Projects",
  languages: "Languages",
  contacts: "Contacts",
  saveTitle: "Want to keep the resume?",
  saveText:
    "Everything above is already on the site — there is nothing to download. If you prefer a file at hand, you can save this page as a PDF below.",
  print: "Download the resume as PDF",
};

export const resumeCopy: Record<Locale, ResumeCopy> = { ru, uk, en };
