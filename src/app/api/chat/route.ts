import { NextRequest, NextResponse } from "next/server";
import { aiErrors } from "@/content/i18n/ai";
import { defaultLocale, isLocale } from "@/i18n/config";
import { isValidHistory } from "@/lib/chat";
import { askModel } from "@/lib/openrouter";
import { SYSTEM_PROMPT, languageContext, pageContext } from "@/lib/site-knowledge";

// Stateless proxy to a single OpenRouter model — see AGENTS.md's "Exception"
// note for why this is allowed to exist on a stage that otherwise has no
// backend. No history is stored here: the client resends its own transcript
// on every turn, and this route never writes it anywhere.
const MAX_TOKENS = 500;

// The system prompt is built from the site's own content (src/content) in
// src/lib/site-knowledge.ts, so the bot knows services, projects, skills and
// the page map — and says so honestly when something isn't on the site.

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    body = null;
  }
  const { messages: history, page, locale: rawLocale } = (body ?? {}) as {
    messages?: unknown;
    /** Path of the page the visitor has open; ignored unless it's a real route. */
    page?: unknown;
    /** Language of that page; errors and the first reply use it. */
    locale?: unknown;
  };
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const t = aiErrors[locale];

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return NextResponse.json({ error: t.chatNoKey }, { status: 503 });
  if (body === null) return NextResponse.json({ error: t.badRequest }, { status: 400 });
  if (!isValidHistory(history)) return NextResponse.json({ error: t.badHistory }, { status: 400 });

  const result = await askModel({
    apiKey,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...languageContext(locale),
      ...pageContext(page),
      ...history,
    ],
    maxTokens: MAX_TOKENS,
    // Low-ish: answers should stick to the site's facts, not improvise.
    temperature: 0.4,
  });
  if (!result.ok) return NextResponse.json({ error: t[result.code] }, { status: result.status });
  return NextResponse.json({ reply: result.reply });
}
