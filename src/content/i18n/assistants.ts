import type { Locale } from "@/i18n/config";

// Interface texts of the AI chat widget (src/components/chat-widget.tsx) and
// the cost-estimate assistant (src/components/estimate-assistant.tsx).

const ru = {
  common: {
    tooLong: (max: number) => `Сообщение слишком длинное (максимум ${max} символов).`,
    failed: "Что-то пошло не так. Попробуйте ещё раз.",
    offline: "Нет связи с сервером. Проверьте подключение.",
    typing: "Печатает",
  },
  chat: {
    open: "Открыть чат с ИИ",
    dialog: "Чат с ИИ-моделью",
    title: "Чат с ИИ",
    subtitle: "DeepSeek через OpenRouter — не Артём",
    close: "Закрыть чат",
    empty:
      "Это языковая модель, а не Артём и не запись его ответов. С ней можно поговорить о чём угодно — а ещё она знает содержимое этого сайта: услуги, проекты, навыки, резюме — и подскажет, где что найти. Заказ принимает только Артём: через форму «Заказать проект» или напрямую. История разговора не сохраняется на сервере — она живёт только в этой открытой вкладке.",
    placeholder: "Сообщение… (Enter — отправить, Shift+Enter — новая строка)",
    input: "Текст сообщения",
    send: "Отправить сообщение",
  },
  estimate: {
    greeting:
      "Здравствуйте! Я ИИ-ассистент этого сайта, а не Артём. Расскажите, что хотите сделать, — я задам несколько уточняющих вопросов и соберу описание проекта, которое можно отправить Артёму. С чего начнём: сайт, Telegram-бот, Excel-агент, AI-ассистент, сервер и домен или что-то другое?",
    conversation: "Разговор с ассистентом",
    log: "Переписка с ассистентом",
    drafting: "Собираю описание",
    quick: "Быстрый ответ на первый вопрос",
    unavailable: "Ассистент сейчас недоступен — заявку можно оставить вручную.",
    order: "Заказать разработку",
    full: "Диалог получился достаточно длинным — нажмите «Сформировать описание проекта», остальное Артём уточнит сам.",
    answer: "Ваш ответ",
    answerPlaceholder: "Ваш ответ… (Enter — отправить, Shift+Enter — новая строка)",
    send: "Отправить",
    redraft: "Собрать описание заново",
    draft: "Сформировать описание проекта",
    restart: "Начать заново",
    hintWait: "Станет доступно после двух ваших ответов.",
    hintReplace: "Новое описание заменит текст справа: правки в нём пропадут.",
    hintReady: "Когда расскажете достаточно — ассистент соберёт черновик, и вы его проверите.",
    aside: "Описание проекта и отправка",
    briefTitle: "Предварительное описание проекта",
    briefNote:
      "Это черновик, который составил ИИ по вашим ответам. Он мог что-то понять неточно — проверьте и поправьте текст: Артёму уйдёт ровно то, что написано ниже, и только после нажатия «Отправить заявку». Стоимость и сроки Артём назовёт сам.",
    howTitle: "Как это работает",
    steps: [
      ["Отвечайте на вопросы", "Ассистент выяснит задачу: что нужно сделать, для кого, с какими данными и сервисами."],
      ["Получите черновик описания", "Нажмите «Сформировать описание проекта» — ассистент соберёт ваши ответы в связный текст."],
      ["Проверьте и отправьте", "Поправьте текст, оставьте контакт и отправьте заявку Артёму. Он посчитает стоимость сам."],
    ] as [string, string][],
    manual: "Не хочется общаться с ассистентом? Заявку можно оставить и вручную:",
  },
};

export type AssistantsCopy = typeof ru;

const uk: AssistantsCopy = {
  common: {
    tooLong: (max) => `Повідомлення задовге (максимум ${max} символів).`,
    failed: "Щось пішло не так. Спробуйте ще раз.",
    offline: "Немає зв’язку із сервером. Перевірте підключення.",
    typing: "Друкує",
  },
  chat: {
    open: "Відкрити чат зі ШІ",
    dialog: "Чат зі ШІ-моделлю",
    title: "Чат зі ШІ",
    subtitle: "DeepSeek через OpenRouter — не Артем",
    close: "Закрити чат",
    empty:
      "Це мовна модель, а не Артем і не запис його відповідей. З нею можна поговорити про будь-що — а ще вона знає вміст цього сайту: послуги, проєкти, навички, резюме — і підкаже, де що знайти. Замовлення приймає лише Артем: через форму «Замовити проєкт» або напряму. Історія розмови не зберігається на сервері — вона живе тільки в цій відкритій вкладці.",
    placeholder: "Повідомлення… (Enter — надіслати, Shift+Enter — новий рядок)",
    input: "Текст повідомлення",
    send: "Надіслати повідомлення",
  },
  estimate: {
    greeting:
      "Вітаю! Я ШІ-асистент цього сайту, а не Артем. Розкажіть, що хочете зробити, — я поставлю кілька уточнювальних запитань і зберу опис проєкту, який можна надіслати Артему. З чого почнемо: сайт, Telegram-бот, Excel-агент, AI-асистент, сервер і домен чи щось інше?",
    conversation: "Розмова з асистентом",
    log: "Листування з асистентом",
    drafting: "Збираю опис",
    quick: "Швидка відповідь на перше запитання",
    unavailable: "Асистент зараз недоступний — заявку можна залишити вручну.",
    order: "Замовити розробку",
    full: "Діалог вийшов досить довгим — натисніть «Сформувати опис проєкту», решту Артем уточнить сам.",
    answer: "Ваша відповідь",
    answerPlaceholder: "Ваша відповідь… (Enter — надіслати, Shift+Enter — новий рядок)",
    send: "Надіслати",
    redraft: "Зібрати опис заново",
    draft: "Сформувати опис проєкту",
    restart: "Почати заново",
    hintWait: "Стане доступно після двох ваших відповідей.",
    hintReplace: "Новий опис замінить текст праворуч: правки в ньому зникнуть.",
    hintReady: "Коли розкажете достатньо — асистент збере чернетку, і ви її перевірите.",
    aside: "Опис проєкту та надсилання",
    briefTitle: "Попередній опис проєкту",
    briefNote:
      "Це чернетка, яку склав ШІ за вашими відповідями. Він міг щось зрозуміти неточно — перевірте й виправте текст: Артему піде саме те, що написано нижче, і лише після натискання «Надіслати заявку». Вартість і строки Артем назве сам.",
    howTitle: "Як це працює",
    steps: [
      ["Відповідайте на запитання", "Асистент з’ясує задачу: що потрібно зробити, для кого, з якими даними й сервісами."],
      ["Отримайте чернетку опису", "Натисніть «Сформувати опис проєкту» — асистент збере ваші відповіді у зв’язний текст."],
      ["Перевірте й надішліть", "Виправте текст, залиште контакт і надішліть заявку Артему. Він порахує вартість сам."],
    ],
    manual: "Не хочеться спілкуватися з асистентом? Заявку можна залишити й вручну:",
  },
};

const en: AssistantsCopy = {
  common: {
    tooLong: (max) => `The message is too long (${max} characters at most).`,
    failed: "Something went wrong. Please try again.",
    offline: "No connection to the server. Check your connection.",
    typing: "Typing",
  },
  chat: {
    open: "Open the AI chat",
    dialog: "Chat with an AI model",
    title: "AI chat",
    subtitle: "DeepSeek via OpenRouter — not Artem",
    close: "Close the chat",
    empty:
      "This is a language model, not Artem and not a recording of his answers. You can talk to it about anything — and it also knows what is on this site: services, projects, skills, the resume — and will tell you where to find things. Only Artem takes orders: through the “Order a project” form or directly. The conversation is not stored on the server — it lives only in this open tab.",
    placeholder: "Message… (Enter to send, Shift+Enter for a new line)",
    input: "Message text",
    send: "Send the message",
  },
  estimate: {
    greeting:
      "Hello! I am this site’s AI assistant, not Artem. Tell me what you want to build — I will ask a few clarifying questions and put together a project description you can send to Artem. Where shall we start: a website, a Telegram bot, an Excel agent, an AI assistant, a server and domain, or something else?",
    conversation: "Conversation with the assistant",
    log: "Messages with the assistant",
    drafting: "Drafting the description",
    quick: "Quick answer to the first question",
    unavailable: "The assistant is unavailable right now — you can fill in the request by hand.",
    order: "Order development",
    full: "The conversation is long enough — press “Draft the project description”, Artem will clarify the rest himself.",
    answer: "Your answer",
    answerPlaceholder: "Your answer… (Enter to send, Shift+Enter for a new line)",
    send: "Send",
    redraft: "Draft the description again",
    draft: "Draft the project description",
    restart: "Start over",
    hintWait: "Available after two of your answers.",
    hintReplace: "A new description replaces the text on the right: your edits there will be lost.",
    hintReady: "Once you have told enough, the assistant drafts a description for you to check.",
    aside: "Project description and sending",
    briefTitle: "Draft project description",
    briefNote:
      "This is a draft the AI wrote from your answers. It may have misunderstood something — check and correct the text: Artem receives exactly what is written below, and only after you press “Send request”. Artem will name the cost and timing himself.",
    howTitle: "How it works",
    steps: [
      ["Answer the questions", "The assistant finds out the task: what needs to be done, for whom, with which data and services."],
      ["Get a draft description", "Press “Draft the project description” — the assistant turns your answers into a coherent text."],
      ["Check and send", "Correct the text, leave a contact and send the request to Artem. He will work out the cost himself."],
    ],
    manual: "Rather not talk to an assistant? You can fill in the request by hand:",
  },
};

export const assistantsCopy: Record<Locale, AssistantsCopy> = { ru, uk, en };
