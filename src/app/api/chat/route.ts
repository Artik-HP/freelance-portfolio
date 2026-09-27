import { NextRequest, NextResponse } from "next/server";
import {
  CHAT_MAX_HISTORY_MESSAGES,
  CHAT_MAX_MESSAGE_LENGTH,
  type ChatMessage,
} from "@/lib/chat";
import { SYSTEM_PROMPT, pageContext } from "@/lib/site-knowledge";

// Stateless proxy to a single OpenRouter model — see AGENTS.md's "Exception"
// note for why this is allowed to exist on a stage that otherwise has no
// backend. No history is stored here: the client resends its own transcript
// on every turn, and this route never writes it anywhere.
const MODEL = "deepseek/deepseek-v4-flash";
const MAX_TOKENS = 500;
const REQUEST_TIMEOUT_MS = 20_000;

// The system prompt is built from the site's own content (src/content) in
// src/lib/site-knowledge.ts, so the bot knows services, projects, skills and
// the page map — and says so honestly when something isn't on the site.

function isValidHistory(value: unknown): value is ChatMessage[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= CHAT_MAX_HISTORY_MESSAGES &&
    value.every(
      (m): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        (m as { role?: unknown }).role !== undefined &&
        ((m as { role?: unknown }).role === "user" ||
          (m as { role?: unknown }).role === "assistant") &&
        typeof (m as { content?: unknown }).content === "string" &&
        (m as { content: string }).content.length > 0 &&
        (m as { content: string }).content.length <= CHAT_MAX_MESSAGE_LENGTH,
    )
  );
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Чат временно недоступен: не настроен ключ API на сервере." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const history = (body as { messages?: unknown } | null)?.messages;
  // Path of the page the visitor has open; ignored unless it's a real route.
  const page = (body as { page?: unknown } | null)?.page;
  if (!isValidHistory(history)) {
    return NextResponse.json(
      {
        error:
          "Сообщение пустое, слишком длинное или история переписки повреждена.",
      },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const upstream = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...pageContext(page), ...history],
          max_tokens: MAX_TOKENS,
          // Low-ish: answers should stick to the site's facts, not improvise.
          temperature: 0.4,
          // DeepSeek V4 Flash is a reasoning model: left on, it spends
          // completion tokens "thinking" before it ever writes a visible
          // answer, and a modest max_tokens can be exhausted by that phase
          // alone — content comes back null. Disabling it made replies
          // ~40x cheaper in testing and removed that failure mode entirely.
          reasoning: { enabled: false },
        }),
        signal: controller.signal,
      },
    );

    if (!upstream.ok) {
      const rateLimited = upstream.status === 429;
      return NextResponse.json(
        {
          error: rateLimited
            ? "Слишком много запросов. Попробуйте через минуту."
            : "Модель сейчас недоступна. Попробуйте позже.",
        },
        { status: rateLimited ? 429 : 502 },
      );
    }

    const data = (await upstream.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return NextResponse.json(
        { error: "Модель вернула пустой ответ. Попробуйте переформулировать." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: timedOut
          ? "Модель отвечает слишком долго. Попробуйте ещё раз."
          : "Не удалось связаться с моделью.",
      },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
