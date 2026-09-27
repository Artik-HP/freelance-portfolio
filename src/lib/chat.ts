// Shared between the client widget and the server route so both sides agree
// on the wire format and limits without duplicating magic numbers.

export type ChatRole = "user" | "assistant";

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
