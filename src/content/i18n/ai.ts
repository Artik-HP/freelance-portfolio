import type { Locale } from "@/i18n/config";

// Error messages of the two AI routes (/api/chat, /api/estimate), in the
// language of the page the request came from. Codes, not texts, travel from
// src/lib/openrouter.ts, so the provider's own wording never reaches a visitor.

export type AiErrorCode =
  | "chatNoKey"
  | "estimateNoKey"
  | "badRequest"
  | "badHistory"
  | "rateLimited"
  | "tooManyEstimates"
  | "unavailable"
  | "empty"
  | "timeout"
  | "network"
  | "briefFailed";

export const aiErrors: Record<Locale, Record<AiErrorCode, string>> = {
  ru: {
    chatNoKey: "Чат временно недоступен: не настроен ключ API на сервере.",
    estimateNoKey: "Ассистент временно недоступен: на сервере не настроен ключ ИИ.",
    badRequest: "Некорректный запрос.",
    badHistory: "Сообщение пустое, слишком длинное или история переписки повреждена.",
    rateLimited: "Слишком много запросов. Попробуйте через минуту.",
    tooManyEstimates: "Слишком много запросов с вашего адреса. Попробуйте позже или заполните заявку вручную.",
    unavailable: "Модель сейчас недоступна. Попробуйте позже.",
    empty: "Модель вернула пустой ответ. Попробуйте переформулировать.",
    timeout: "Модель отвечает слишком долго. Попробуйте ещё раз.",
    network: "Не удалось связаться с моделью.",
    briefFailed: "Не получилось собрать описание. Уточните задачу в чате и попробуйте ещё раз.",
  },
  uk: {
    chatNoKey: "Чат тимчасово недоступний: на сервері не налаштовано ключ API.",
    estimateNoKey: "Асистент тимчасово недоступний: на сервері не налаштовано ключ ШІ.",
    badRequest: "Некоректний запит.",
    badHistory: "Повідомлення порожнє, задовге або історію листування пошкоджено.",
    rateLimited: "Забагато запитів. Спробуйте за хвилину.",
    tooManyEstimates: "Забагато запитів з вашої адреси. Спробуйте пізніше або заповніть заявку вручну.",
    unavailable: "Модель зараз недоступна. Спробуйте пізніше.",
    empty: "Модель повернула порожню відповідь. Спробуйте переформулювати.",
    timeout: "Модель відповідає надто довго. Спробуйте ще раз.",
    network: "Не вдалося зв’язатися з моделлю.",
    briefFailed: "Не вдалося зібрати опис. Уточніть задачу в чаті й спробуйте ще раз.",
  },
  en: {
    chatNoKey: "The chat is temporarily unavailable: the API key is not configured on the server.",
    estimateNoKey: "The assistant is temporarily unavailable: the AI key is not configured on the server.",
    badRequest: "Invalid request.",
    badHistory: "The message is empty or too long, or the conversation history is damaged.",
    rateLimited: "Too many requests. Try again in a minute.",
    tooManyEstimates: "Too many requests from your address. Try later or fill in the request by hand.",
    unavailable: "The model is unavailable right now. Try later.",
    empty: "The model returned an empty answer. Try rephrasing.",
    timeout: "The model is taking too long. Try again.",
    network: "Could not reach the model.",
    briefFailed: "Could not draft the description. Clarify the task in the chat and try again.",
  },
};
