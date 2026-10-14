import type { ChatMessage } from "@/lib/chat";

// The one OpenRouter model this site talks to (AGENTS.md: "a single OpenRouter
// model"). The chat widget and the estimate assistant both use it, so changing
// the model is a one-line change here.
export const OPENROUTER_MODEL = "deepseek/deepseek-v4-flash";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export type ModelResult =
  | { ok: true; reply: string }
  | { ok: false; status: 429 | 502 | 504; error: string };

interface AskOptions {
  apiKey: string;
  messages: (ChatMessage | { role: "system"; content: string })[];
  maxTokens: number;
  temperature: number;
  timeoutMs?: number;
}

// One non-streaming completion. Failures are turned into the Russian messages
// the browser shows; the key and the provider's own error text never leave here.
export async function askModel({ apiKey, messages, maxTokens, temperature, timeoutMs = 20_000 }: AskOptions): Promise<ModelResult> {
  try {
    const upstream = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages,
        max_tokens: maxTokens,
        temperature,
        // DeepSeek V4 Flash is a reasoning model: left on, it can spend the whole
        // token budget "thinking" and return no visible answer (see /api/chat).
        reasoning: { enabled: false },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!upstream.ok) {
      return upstream.status === 429
        ? { ok: false, status: 429, error: "Слишком много запросов. Попробуйте через минуту." }
        : { ok: false, status: 502, error: "Модель сейчас недоступна. Попробуйте позже." };
    }

    const data = (await upstream.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return { ok: false, status: 502, error: "Модель вернула пустой ответ. Попробуйте переформулировать." };
    }
    return { ok: true, reply };
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
    return timedOut
      ? { ok: false, status: 504, error: "Модель отвечает слишком долго. Попробуйте ещё раз." }
      : { ok: false, status: 502, error: "Не удалось связаться с моделью." };
  }
}
