import { DEADLINES, LEAD_SOURCES, PROJECT_TYPES } from "./options";
import type { ContactKind, Lead } from "./schema";

// Turns a validated request into the one plain-text message the owner reads in
// Telegram. Plain text on purpose (no parse_mode): whatever the visitor typed
// cannot be interpreted as Markdown/HTML, so it cannot dress itself up as a
// button, a link label or a fake system line.

const CONTACT_LABEL: Record<ContactKind, string> = {
  email: "email",
  telegram: "Telegram",
  phone: "телефон",
};

// The owner reads Russian; this line tells him which language to answer in.
const LANGUAGE: Record<Lead["locale"], string> = {
  ru: "русский",
  uk: "украинский",
  en: "английский",
};

// Telegram's hard limit is 4096 characters; stay a little under it.
export const TELEGRAM_TEXT_LIMIT = 4000;

export function buildLeadMessage(lead: Lead): string {
  const type = PROJECT_TYPES.find((t) => t.id === lead.projectType)?.label ?? lead.projectType;
  const deadline = DEADLINES.find((d) => d.id === lead.deadline)?.label ?? lead.deadline;
  const title =
    lead.kind === "estimate"
      ? "🧮 Заявка после расчёта стоимости (черновик описания от ИИ-ассистента)"
      : "🆕 Заявка на разработку";

  const lines = [
    title,
    "",
    `Имя: ${lead.name}`,
    `Связь: ${lead.contact.value} (${CONTACT_LABEL[lead.contact.kind]})`,
    `Тип проекта: ${type}`,
    `Срок: ${deadline}`,
    `Бюджет: ${lead.budget || "не указан"}`,
    `Откуда: ${LEAD_SOURCES[lead.source]}`,
    `Язык сайта: ${LANGUAGE[lead.locale]}`,
    "",
    lead.kind === "estimate" ? "Описание проекта:" : "Описание задачи:",
    lead.description,
  ];

  const text = lines.join("\n");
  return text.length <= TELEGRAM_TEXT_LIMIT ? text : text.slice(0, TELEGRAM_TEXT_LIMIT - 1) + "…";
}
