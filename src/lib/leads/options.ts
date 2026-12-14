// Shared by the order form (browser) and the Server Action (server): the lists
// of choices, the length limits and the shape of the form's state. Deliberately
// free of zod and of anything server-only, so importing it into a client
// component adds almost nothing to the page.

export const PROJECT_TYPES = [
  { id: "website", label: "Сайт или лендинг" },
  { id: "telegram-bot", label: "Telegram-бот" },
  { id: "excel-agent", label: "Excel-агент: автоматизация таблиц" },
  { id: "ai-assistant", label: "AI-ассистент" },
  { id: "server", label: "Сервер, домен, деплой" },
  { id: "other", label: "Другое" },
] as const;

export type ProjectTypeId = (typeof PROJECT_TYPES)[number]["id"];

export const DEADLINES = [
  { id: "unknown", label: "Пока не знаю" },
  { id: "asap", label: "Срочно, в ближайшие 2 недели" },
  { id: "month", label: "В течение месяца" },
  { id: "quarter", label: "В течение 1–3 месяцев" },
] as const;

export type DeadlineId = (typeof DEADLINES)[number]["id"];

// Where the visitor pressed the button. It only tells the owner which door the
// request came through — it never changes what is validated or delivered.
export const LEAD_SOURCES = {
  hero: "главная, кнопка в первом экране",
  "home-contact": "главная, блок «Начнём с вашей задачи»",
  contact: "страница «Контакты»",
  demo: "страница «Демонстрация»",
  "order-page": "страница «Заказать проект», вкладка «Заявка»",
  estimate: "расчёт стоимости с ИИ-ассистентом",
} as const;

export type LeadSource = keyof typeof LEAD_SOURCES;

export type LeadKind = "order" | "estimate";

// The numbers are chosen so that a full request always fits into one Telegram
// message (4096 characters): header + short fields ≈ 400, description ≤ 3200.
export const LEAD_LIMITS = {
  name: { min: 2, max: 60 },
  contact: { max: 80 },
  description: { min: 20, max: 2000 },
  // The estimate assistant's brief is longer than something typed by hand.
  brief: { min: 40, max: 3200 },
  budget: { max: 80 },
} as const;

export type LeadField =
  | "name"
  | "contact"
  | "projectType"
  | "description"
  | "deadline"
  | "budget"
  | "consent";

export type LeadValues = Partial<Record<LeadField, string>>;

export type LeadFailureReason =
  | "not_configured" // the owner has not connected the Telegram channel yet
  | "delivery" // Telegram did not confirm the message
  | "rate_limited"
  | "too_fast"
  | "suspicious";

// What the form renders. Values are echoed back on every non-success result:
// React 19 resets the fields of a <form action> once the action settles, so
// without this a visitor would lose the task description they just wrote.
export type LeadActionState =
  | undefined
  | { status: "invalid"; errors: Partial<Record<LeadField, string>>; values: LeadValues }
  | { status: "failed"; reason: LeadFailureReason; message: string; values: LeadValues }
  | { status: "sent"; duplicate: boolean };
