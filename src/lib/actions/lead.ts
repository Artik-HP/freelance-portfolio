"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { buildLeadMessage } from "@/lib/leads/format";
import type { LeadActionState, LeadFailureReason, LeadValues } from "@/lib/leads/options";
import { checkRate, clientKey, markDelivered, wasDelivered } from "@/lib/leads/rate-limit";
import { parseLeadForm } from "@/lib/leads/schema";
import { deliverToOwner } from "@/lib/leads/telegram";

// The order form's Server Action. Used by the dialog and /order (kind "order")
// and by the estimate assistant's "send to Artem" step (kind "estimate").
//
// Order of work: honeypot → fill time → validation → rate limit → duplicate
// check → delivery. The visitor is told "sent" only when Telegram confirmed the
// message; every other outcome is reported as what it is (AGENTS.md: a faked
// success would be the banned "simulated contact submission").

const PER_ADDRESS = { limit: 5, windowMs: 60 * 60 * 1000 };
const EVERYONE = { limit: 40, windowMs: 60 * 60 * 1000 };
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
// A person cannot read a form, write a task and press send in under this long.
const MIN_FILL_TIME_MS = 2500;

const MESSAGES: Record<LeadFailureReason, string> = {
  not_configured:
    "Приём заявок через сайт ещё не подключён, поэтому заявка не отправлена. Напишите напрямую — контакты ниже.",
  delivery: "Не удалось доставить заявку. Попробуйте ещё раз через минуту или напишите напрямую.",
  rate_limited: "С вашего адреса отправлено слишком много заявок. Попробуйте позже или напишите напрямую.",
  too_fast: "Форма отправилась слишком быстро. Проверьте поля и нажмите «Отправить» ещё раз.",
  suspicious: "Не удалось отправить заявку. Напишите напрямую — контакты ниже.",
};

function failed(reason: LeadFailureReason, values: LeadValues): LeadActionState {
  return { status: "failed", reason, message: MESSAGES[reason], values };
}

export async function submitLeadAction(
  _previous: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const parsed = parseLeadForm(formData);

  // Hidden field no person sees or fills. Reported like any other failure,
  // never as a success.
  if (String(formData.get("hp_note") ?? "").trim() !== "") return failed("suspicious", parsed.values);

  const startedAt = Number(formData.get("startedAt"));
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_TIME_MS) return failed("too_fast", parsed.values);
  }

  if (!parsed.ok) return { status: "invalid", errors: parsed.errors, values: parsed.values };
  const { lead, values } = parsed;

  const address = clientKey(await headers());
  const mine = checkRate(`lead:${address}`, PER_ADDRESS.limit, PER_ADDRESS.windowMs);
  const all = checkRate("lead:all", EVERYONE.limit, EVERYONE.windowMs);
  if (!mine.allowed || !all.allowed) return failed("rate_limited", values);

  // Only a hash is remembered for the duplicate check: the text itself never
  // lingers in the server's memory.
  const fingerprint = createHash("sha256")
    .update(`${lead.contact.value}|${lead.description}`.toLowerCase())
    .digest("hex");
  if (wasDelivered(fingerprint, DUPLICATE_WINDOW_MS)) return { status: "sent", duplicate: true };

  const result = await deliverToOwner(buildLeadMessage(lead));
  if (!result.ok) return failed(result.reason === "not_configured" ? "not_configured" : "delivery", values);

  markDelivered(fingerprint);
  return { status: "sent", duplicate: false };
}
