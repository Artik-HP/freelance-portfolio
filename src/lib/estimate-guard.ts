import type { Locale } from "@/i18n/config";

// The assistant is told never to name a price (src/lib/estimate-prompt.ts) and the
// page promises that it does not. A model is a model, though, so this is the check
// that keeps the promise true on the day it slips: a price in its answer that
// appears in nothing the visitor wrote is the model's own invention and never
// leaves the server. A price the VISITOR named may be repeated back — the brief has
// a line "Бюджет, который назвал клиент" and echoing it is its job.
//
// Only prices are checked, because they are recognisable (a number next to a
// currency). Deadlines are not: "за две недели" is just as often the visitor's own
// wish, and guessing wrong would swallow a legitimate sentence.

const NUMBER = String.raw`\d[\d\s  .,]*`;
// Russian, Ukrainian and English spellings: the assistant speaks all three.
const CURRENCY = String.raw`(?:₽|\$|€|₴|£|руб(?:\.|[а-яёії]*)|грн|грив(?:н[а-яёії]*|ен|ень)|uah|usd|eur|gbp|rub|дол(?:л|ар)[а-яёії]*|евро|євро|dollars?|bucks|euros?|hryvn(?:ia|ias|ya)|roubles?|rubles?|pounds?)`;
const THOUSANDS = String.raw`(?:(?:тыс|тис)(?:\.|[а-яёії]*)?\s*|k\s*|thousand\s*)?`;
const PRICE = new RegExp(`(${NUMBER})\\s*${THOUSANDS}${CURRENCY}(?![a-zа-яёії])|${CURRENCY}\\s*(${NUMBER})`, "giu");

const digitsOf = (s: string) => s.replace(/\D/g, "");

/** What the assistant says instead of an answer that named a price. */
export const NO_PRICE_REPLIES: Record<Locale, string> = {
  ru: "Цену и сроки я не называю — их назначит Артём, когда прочитает описание проекта. Расскажите, пожалуйста, подробнее о задаче: что самое важное должно получиться?",
  uk: "Ціну й строки я не називаю — їх призначить Артем, коли прочитає опис проєкту. Розкажіть, будь ласка, докладніше про задачу: що найважливіше має вийти?",
  en: "I don’t name prices or deadlines — Artem sets them after reading the project description. Could you tell me more about the task: what is the most important result?",
};
export const NO_PRICE_REPLY = NO_PRICE_REPLIES.ru;

/** Prices in `text` that no message of the visitor contains. */
export function inventedPrices(text: string, visitorTexts: string[]): string[] {
  const said = new Set(
    visitorTexts.flatMap((t) => [...t.matchAll(new RegExp(NUMBER, "g"))].map((m) => digitsOf(m[0])).filter(Boolean)),
  );
  const found: string[] = [];
  for (const match of text.matchAll(PRICE)) {
    const number = digitsOf(match[1] ?? match[2] ?? "");
    if (!number) continue;
    // "30 тыс." and "30 000" are the same sum
    const variants = [number, number + "000", number.replace(/000$/, "")];
    if (!variants.some((v) => said.has(v))) found.push(match[0].trim());
  }
  return found;
}

/** A chat answer, or the fixed reply if the answer named a price of its own. */
export function guardReply(reply: string, visitorTexts: string[], locale: Locale = "ru"): string {
  return inventedPrices(reply, visitorTexts).length > 0 ? NO_PRICE_REPLIES[locale] : reply;
}

/**
 * The brief with every line that carries an invented price emptied ("Поле: не
 * уточнено") or, if the line has no field name, dropped.
 */
export function guardBrief(brief: string, visitorTexts: string[], unknown = "не уточнено"): string {
  return brief
    .split("\n")
    .flatMap((line) => {
      if (inventedPrices(line, visitorTexts).length === 0) return [line];
      const colon = line.indexOf(":");
      return colon === -1 ? [] : [`${line.slice(0, colon)}: ${unknown}`];
    })
    .join("\n");
}
