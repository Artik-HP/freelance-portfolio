import * as z from "zod";
import {
  DEADLINES,
  LEAD_LIMITS,
  LEAD_SOURCES,
  PROJECT_TYPES,
  type DeadlineId,
  type LeadField,
  type LeadKind,
  type LeadSource,
  type LeadValues,
  type ProjectTypeId,
} from "./options";

// Validation of the order form. Runs on the server (src/lib/actions/lead.ts)
// for every request, whatever the browser did or did not check: a Server
// Action is a public POST endpoint, so the form's HTML attributes are only a
// convenience for honest visitors.

export type ContactKind = "email" | "telegram" | "phone";
export interface ParsedContact {
  kind: ContactKind;
  value: string;
}

const TELEGRAM_HANDLE = /^[A-Za-z][A-Za-z0-9_]{4,31}$/;
const EMAIL = z.email();

// One field for "how to reach me" instead of three: a visitor types what they
// have, and the owner sees which kind it was. Returns null for anything else,
// including a bare nickname without "@" — that could be anything.
export function parseContact(raw: string): ParsedContact | null {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return null;

  if (value.includes("@") && !value.startsWith("@") && EMAIL.safeParse(value).success) {
    return { kind: "email", value };
  }

  const link = value.match(/^(?:https?:\/\/)?(?:t\.me|telegram\.me)\/([A-Za-z0-9_]+)\/?$/i);
  const handle = link ? link[1] : value.startsWith("@") ? value.slice(1) : null;
  if (handle !== null && TELEGRAM_HANDLE.test(handle)) {
    return { kind: "telegram", value: "@" + handle };
  }

  // Spaces, dashes, dots and brackets are formatting; what is left must look
  // like an international number (E.164 allows at most 15 digits).
  const compact = value.replace(/[\s().-]/g, "");
  if (/^\+?\d{7,15}$/.test(compact)) {
    return { kind: "phone", value: (value.startsWith("+") ? "+" : "") + compact.replace(/^\+/, "") };
  }
  return null;
}

// Control characters would be harmless in React, but they travel on into a
// Telegram message and into the owner's notifications — drop them at the door.
const CONTROL_CHARS = new RegExp("[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F" + String.fromCharCode(0x2028, 0x2029) + "]", "g");

function oneLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function multiLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_CHARS, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

const projectIds = PROJECT_TYPES.map((t) => t.id) as [ProjectTypeId, ...ProjectTypeId[]];
const deadlineIds = DEADLINES.map((d) => d.id) as [DeadlineId, ...DeadlineId[]];
const sourceIds = Object.keys(LEAD_SOURCES) as [LeadSource, ...LeadSource[]];

function baseShape(descriptionLimits: { min: number; max: number }) {
  return z.object({
    // The checks run in order and the form shows the first message, so the
    // "empty" wording comes before the "too short" one.
    name: z
      .string({ error: "Введите имя." })
      .min(1, "Введите имя.")
      .min(LEAD_LIMITS.name.min, "Имя слишком короткое.")
      .max(LEAD_LIMITS.name.max, `Имя длиннее ${LEAD_LIMITS.name.max} символов.`),
    contact: z
      .string({ error: "Укажите, как с вами связаться." })
      .min(1, "Укажите, как с вами связаться.")
      .max(LEAD_LIMITS.contact.max, `Контакт длиннее ${LEAD_LIMITS.contact.max} символов.`)
      .refine((v) => parseContact(v) !== null, "Нужен Telegram (@имя), email или телефон с кодом страны."),
    projectType: z.enum(projectIds, { error: "Выберите тип проекта." }),
    description: z
      .string({ error: "Опишите задачу." })
      .min(1, "Опишите задачу.")
      .min(
        descriptionLimits.min,
        `Опишите задачу подробнее: хотя бы пару предложений (от ${descriptionLimits.min} символов).`,
      )
      .max(descriptionLimits.max, `Описание длиннее ${descriptionLimits.max} символов.`),
    deadline: z.enum(deadlineIds, { error: "Выберите срок из списка." }),
    budget: z.string().max(LEAD_LIMITS.budget.max, `Бюджет длиннее ${LEAD_LIMITS.budget.max} символов.`),
    consent: z.literal("on", { error: "Нужно согласие на передачу заявки." }),
  });
}

export interface Lead {
  kind: LeadKind;
  source: LeadSource;
  name: string;
  contact: ParsedContact;
  projectType: ProjectTypeId;
  description: string;
  deadline: DeadlineId;
  budget: string;
}

// `values` is the cleaned text of every field, returned on success too: the
// action needs it to hand the form back whatever happens later (a rate limit, a
// failed delivery), because React clears the fields once an action settles.
export type ParsedLeadForm =
  | { ok: true; lead: Lead; values: LeadValues }
  | { ok: false; errors: Partial<Record<LeadField, string>>; values: LeadValues };

const orderShape = baseShape(LEAD_LIMITS.description);
const estimateShape = baseShape(LEAD_LIMITS.brief);

export function parseLeadForm(formData: FormData): ParsedLeadForm {
  const kind: LeadKind = formData.get("kind") === "estimate" ? "estimate" : "order";
  const sourceRaw = String(formData.get("source") ?? "");
  const source: LeadSource = sourceIds.includes(sourceRaw as LeadSource)
    ? (sourceRaw as LeadSource)
    : kind === "estimate"
      ? "estimate"
      : "order-page";
  const limits = kind === "estimate" ? LEAD_LIMITS.brief : LEAD_LIMITS.description;

  // The cleaned strings double as the values echoed back to the form.
  const values: LeadValues = {
    name: oneLine(formData.get("name"), LEAD_LIMITS.name.max + 10),
    contact: oneLine(formData.get("contact"), LEAD_LIMITS.contact.max + 10),
    projectType: oneLine(formData.get("projectType"), 40),
    description: multiLine(formData.get("description"), limits.max + 200),
    deadline: oneLine(formData.get("deadline"), 40) || "unknown",
    budget: oneLine(formData.get("budget"), LEAD_LIMITS.budget.max + 10),
    consent: formData.get("consent") === "on" ? "on" : "",
  };

  const parsed = (kind === "estimate" ? estimateShape : orderShape).safeParse(values);
  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors as Partial<Record<LeadField, string[]>>;
    const errors: Partial<Record<LeadField, string>> = {};
    for (const [field, messages] of Object.entries(fieldErrors) as [LeadField, string[]][]) {
      if (messages?.[0]) errors[field] = messages[0];
    }
    return { ok: false, errors, values };
  }

  const data = parsed.data;
  return {
    ok: true,
    values,
    lead: {
      kind,
      source,
      name: data.name,
      // refine() above guarantees this parses
      contact: parseContact(data.contact)!,
      projectType: data.projectType,
      description: data.description,
      deadline: data.deadline,
      budget: data.budget,
    },
  };
}
