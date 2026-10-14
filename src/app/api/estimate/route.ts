import { NextRequest, NextResponse } from "next/server";
import { isValidHistory, type ChatMessage } from "@/lib/chat";
import { guardBrief, guardReply } from "@/lib/estimate-guard";
import { BRIEF_PROMPT, briefInput, buildChatPrompt } from "@/lib/estimate-prompt";
import { PROJECT_TYPES, LEAD_LIMITS, type ProjectTypeId } from "@/lib/leads/options";
import { askModel } from "@/lib/openrouter";
import { checkRate, clientKey } from "@/lib/leads/rate-limit";

// The cost-estimate assistant's backend: a second stateless proxy to the same
// OpenRouter model as /api/chat, under the same rules (AGENTS.md, exceptions of
// 2026-09-27 and 2026-10-14). Nothing is stored: the browser resends its own
// transcript on every call, and this route writes it nowhere.
//
//   { mode: "chat",  messages, projectType? } → { reply }   next clarifying question
//   { mode: "brief", messages }               → { brief }   the drafted description
//
// The assistant never names a price or a deadline (see src/lib/estimate-prompt.ts):
// the owner prices the brief once it reaches them. The prompt asks for that; the
// guard in src/lib/estimate-guard.ts makes sure of it before an answer is sent on.

const CHAT_MAX_TOKENS = 450;
const BRIEF_MAX_TOKENS = 900;
const WINDOW_MS = 60 * 60 * 1000;
const LIMITS = { chat: 40, brief: 8 } as const;

// The model is told not to use markdown, but now and then does; the brief is
// forwarded to the owner as plain text, so strip it here.
function plain(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/`([^`\n]+)`/g, "$1")
    .trim();
}

function isProjectType(value: unknown): value is ProjectTypeId {
  return PROJECT_TYPES.some((t) => t.id === value);
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Ассистент временно недоступен: на сервере не настроен ключ ИИ." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const { mode, messages, projectType } = (body ?? {}) as {
    mode?: unknown;
    messages?: unknown;
    projectType?: unknown;
  };
  if (mode !== "chat" && mode !== "brief") {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }
  if (!isValidHistory(messages)) {
    return NextResponse.json(
      { error: "Сообщение пустое, слишком длинное или история переписки повреждена." },
      { status: 400 },
    );
  }
  const history: ChatMessage[] = messages;
  const visitorTexts = history.filter((m) => m.role === "user").map((m) => m.content);
  // A chat turn answers the visitor, so it must end on their message. A brief is
  // requested after the assistant's last reply, so it may end on either.
  if (mode === "chat" && history[history.length - 1].role !== "user") {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const rate = checkRate(`estimate:${mode}:${clientKey(req.headers)}`, LIMITS[mode], WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Слишком много запросов с вашего адреса. Попробуйте позже или заполните заявку вручную." },
      { status: 429 },
    );
  }

  if (mode === "chat") {
    const result = await askModel({
      apiKey,
      messages: [
        { role: "system", content: buildChatPrompt(isProjectType(projectType) ? projectType : undefined) },
        ...history,
      ],
      maxTokens: CHAT_MAX_TOKENS,
      temperature: 0.5,
    });
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ reply: guardReply(plain(result.reply), visitorTexts) });
  }

  // brief: the client has said at least one thing, and the transcript goes to
  // the model as data, not as turns it should continue.
  if (!history.some((m) => m.role === "user")) {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }
  const result = await askModel({
    apiKey,
    messages: [
      { role: "system", content: BRIEF_PROMPT },
      { role: "user", content: briefInput(history) },
    ],
    maxTokens: BRIEF_MAX_TOKENS,
    temperature: 0.2,
    timeoutMs: 30_000,
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  const brief = guardBrief(plain(result.reply), visitorTexts).slice(0, LEAD_LIMITS.brief.max);
  if (brief.length < LEAD_LIMITS.brief.min) {
    return NextResponse.json(
      { error: "Не получилось собрать описание. Уточните задачу в чате и попробуйте ещё раз." },
      { status: 502 },
    );
  }
  return NextResponse.json({ brief });
}
