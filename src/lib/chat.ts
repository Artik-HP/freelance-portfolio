// Shared between the client widget and the server route so both sides agree
// on the wire format and limits without duplicating magic numbers.

export type ChatRole = "user" | "assistant";

// window.dispatchEvent(new Event(OPEN_CHAT_EVENT)) opens the chat widget.
export const OPEN_CHAT_EVENT = "portfolio:open-chat";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

// A single message this long is already far outside normal chat use — it just
// caps how much a single request can cost, not a real UX limit.
export const CHAT_MAX_MESSAGE_LENGTH = 1000;

// Counts user+assistant turns together. Keeps the resent transcript (and so
// the token bill) bounded even in a long conversation; older turns just drop
// off client-side once the conversation runs long.
export const CHAT_MAX_HISTORY_MESSAGES = 20;

// The server never trusts the transcript the browser resends: right shape, right
// roles, non-empty and within the length caps. Shared by every route that proxies
// a visitor's conversation to the model (/api/chat, /api/estimate).
export function isValidHistory(value: unknown): value is ChatMessage[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= CHAT_MAX_HISTORY_MESSAGES &&
    value.every(
      (m): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        ((m as { role?: unknown }).role === "user" || (m as { role?: unknown }).role === "assistant") &&
        typeof (m as { content?: unknown }).content === "string" &&
        (m as { content: string }).content.length > 0 &&
        (m as { content: string }).content.length <= CHAT_MAX_MESSAGE_LENGTH,
    )
  );
}
