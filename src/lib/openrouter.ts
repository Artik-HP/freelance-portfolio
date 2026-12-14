import type { ChatMessage } from "@/lib/chat";
import type { AiErrorCode } from "@/content/i18n/ai";

// The one OpenRouter model this site talks to (AGENTS.md: "a single OpenRouter
// model"). The chat widget and the estimate assistant both use it, so changing
// the model is a one-line change here.
export const OPENROUTER_MODEL = "deepseek/deepseek-v4-flash";
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

export type ModelResult =
  | { ok: true; reply: string }
  | { ok: false; status: 429 | 502 | 504; code: Extract<AiErrorCode, "rateLimited" | "unavailable" | "empty" | "timeout" | "network"> };

interface AskOptions {
  apiKey: string;
  messages: (ChatMessage | { role: "system"; content: string })[];
  maxTokens: number;
  temperature: number;
  timeoutMs?: number;
}

// One non-streaming completion. Failures are turned into codes that the routes
// translate (src/content/i18n/ai.ts); the key and the provider's own error text
// never leave here.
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
        // DeepSeek V4 Flash is a reasoning model: left on, it spends
        // completion tokens "thinking" before it ever writes a visible
        // answer, and a modest max_tokens can be exhausted by that phase
        // alone — content comes back null. Disabling it made replies
        // ~40x cheaper in testing and removed that failure mode entirely.
        reasoning: { enabled: false },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!upstream.ok) {
      return upstream.status === 429
        ? { ok: false, status: 429, code: "rateLimited" }
        : { ok: false, status: 502, code: "unavailable" };
    }

    const data = (await upstream.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return { ok: false, status: 502, code: "empty" };
    }
    return { ok: true, reply };
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
    return timedOut
      ? { ok: false, status: 504, code: "timeout" }
      : { ok: false, status: 502, code: "network" };
  }
}
