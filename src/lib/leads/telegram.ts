import { TELEGRAM_TEXT_LIMIT } from "./format";

// Delivery of a request to the owner: one message through the Telegram Bot API.
// Nothing is stored here — see the 2026-10-14 exception in AGENTS.md.
//
//   TELEGRAM_LEADS_BOT_TOKEN  token of the bot that writes to the owner
//   TELEGRAM_LEADS_CHAT_ID    the owner's chat with that bot (or a group's id)
//   TELEGRAM_API_BASE         optional; a self-hosted Bot API server or the
//                             owner's own gateway. https only, except localhost
//                             (the tests point it at a local stand-in).
//
// Both secrets are read from the server's environment only; they have no
// NEXT_PUBLIC_ prefix, so they are never part of what the browser downloads.

export type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

const DEFAULT_BASE = "https://api.telegram.org";
const TIMEOUT_MS = 8000;

function apiBase(): string | null {
  const raw = process.env.TELEGRAM_API_BASE?.trim();
  if (!raw) return DEFAULT_BASE;
  try {
    const url = new URL(raw);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol === "https:" || (url.protocol === "http:" && local)) {
      return url.origin + url.pathname.replace(/\/+$/, "");
    }
  } catch {
    // fall through: an unusable value is the same as no configuration
  }
  return null;
}

export async function deliverToOwner(text: string): Promise<DeliveryResult> {
  const token = process.env.TELEGRAM_LEADS_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_LEADS_CHAT_ID?.trim();
  const base = apiBase();
  if (!token || !chatId || !base) return { ok: false, reason: "not_configured" };

  try {
    const res = await fetch(`${base}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text.slice(0, TELEGRAM_TEXT_LIMIT),
        disable_web_page_preview: true,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error_code?: number } | null;
    // Telegram answers { ok: true, result } only once it has accepted the message.
    if (res.ok && data?.ok === true) return { ok: true };
    // Status and error code are enough to debug; the body and the token stay out of the log.
    console.error("[leads] Telegram did not accept the message:", res.status, data?.error_code ?? "");
  } catch (error) {
    console.error("[leads] Telegram request failed:", error instanceof Error ? error.name : "unknown");
  }
  return { ok: false, reason: "failed" };
}
