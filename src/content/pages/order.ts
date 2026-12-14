import type { Locale } from "@/i18n/config";

// The /order hub (2.0): the order form, the AI cost estimate and the direct
// contacts on one page, as three tabs. Before 2.0 these were /order,
// /estimate and /contact; the old addresses redirect here (next.config.ts).

const ru = {
  metaTitle: "Заказать проект",
  metaDescription:
    "Заявка на разработку (придёт Артёму в Telegram), оценка проекта с ИИ-ассистентом и прямые контакты: email, телефон, GitHub, Freelancehunt.",
  eyebrow: "НАЧНЁМ С ВАШЕЙ ЗАДАЧИ",
  title: "Заказать проект",
  lead: "Три способа начать — выберите удобный. Цену и сроки Артём называет сам, когда прочитает описание задачи.",
  tabsLabel: "Способ связи",
  tabs: { form: "Заявка", estimate: "Оценка с ИИ", contacts: "Контакты" },
  tabHints: {
    form: "Короткая форма, уходит в Telegram",
    estimate: "Ассистент поможет описать задачу",
    contacts: "Email, телефон, площадки",
  },
  form: {
    label: "Форма заявки",
    asideLabel: "Что будет дальше",
    next: "Что будет дальше",
    unsure: "Не знаете, как описать?",
    unsureText:
      "ИИ-ассистент задаст уточняющие вопросы и соберёт предварительное описание проекта, которое можно отправить прямо оттуда.",
    unsureLink: "Оценка с ИИ",
    demo: "Хотите сначала посмотреть, как это выглядит?",
    demoLink: "Демонстрация на тестовых данных ↗",
  },
  estimate: {
    honesty: [
      "Ассистент — языковая модель (DeepSeek через OpenRouter), а не Артём. Он не называет цен и сроков и ничего не обещает от его имени.",
      "Сайт переписку не хранит: она живёт в этой вкладке и пропадает при перезагрузке. Текст уходит модели, а Артёму — только то, что вы сами отправите.",
    ],
    secrets: "Не пишите пароли, ключи и платёжные данные. Подробнее —",
    privacy: "политика конфиденциальности",
  },
  contacts: {
    direct: "Связаться напрямую",
    platforms: "Другие площадки",
    resume: "Резюме ↗",
    programs: "Мои программы ↗",
    note:
      "Заявка из формы уходит Артёму в Telegram и на сайте не хранится; email, телефон и Freelancehunt — запасные пути, если форма недоступна. Подробнее — в",
    privacy: "политике конфиденциальности",
  },
  copyEmail: { button: "Скопировать email", done: "Адрес скопирован", failed: "Не удалось скопировать. Выделите адрес вручную." },
};

export type OrderCopy = typeof ru;

const uk: OrderCopy = {
  metaTitle: "Замовити проєкт",
  metaDescription:
    "Заявка на розробку (надійде Артему в Telegram), оцінка проєкту з ШІ-асистентом і прямі контакти: email, телефон, GitHub, Freelancehunt.",
  eyebrow: "ПОЧНІМО З ВАШОЇ ЗАДАЧІ",
  title: "Замовити проєкт",
  lead: "Три способи почати — оберіть зручний. Ціну й строки Артем називає сам, коли прочитає опис задачі.",
  tabsLabel: "Спосіб зв’язку",
  tabs: { form: "Заявка", estimate: "Оцінка зі ШІ", contacts: "Контакти" },
  tabHints: {
    form: "Коротка форма, йде в Telegram",
    estimate: "Асистент допоможе описати задачу",
    contacts: "Email, телефон, майданчики",
  },
  form: {
    label: "Форма заявки",
    asideLabel: "Що буде далі",
    next: "Що буде далі",
    unsure: "Не знаєте, як описати?",
    unsureText:
      "ШІ-асистент поставить уточнювальні запитання й збере попередній опис проєкту, який можна надіслати звідти ж.",
    unsureLink: "Оцінка зі ШІ",
    demo: "Хочете спершу подивитися, як це виглядає?",
    demoLink: "Демонстрація на тестових даних ↗",
  },
  estimate: {
    honesty: [
      "Асистент — мовна модель (DeepSeek через OpenRouter), а не Артем. Він не називає цін і строків і нічого не обіцяє від його імені.",
      "Сайт листування не зберігає: воно живе в цій вкладці й зникає після перезавантаження. Текст іде моделі, а Артему — лише те, що ви самі надішлете.",
    ],
    secrets: "Не пишіть паролі, ключі й платіжні дані. Докладніше —",
    privacy: "політика конфіденційності",
  },
  contacts: {
    direct: "Зв’язатися напряму",
    platforms: "Інші майданчики",
    resume: "Резюме ↗",
    programs: "Мої програми ↗",
    note:
      "Заявка з форми йде Артему в Telegram і на сайті не зберігається; email, телефон і Freelancehunt — запасні шляхи, якщо форма недоступна. Докладніше — у",
    privacy: "політиці конфіденційності",
  },
  copyEmail: { button: "Скопіювати email", done: "Адресу скопійовано", failed: "Не вдалося скопіювати. Виділіть адресу вручну." },
};

const en: OrderCopy = {
  metaTitle: "Order a project",
  metaDescription:
    "A development request (it reaches Artem in Telegram), a project estimate with an AI assistant and direct contacts: email, phone, GitHub, Freelancehunt.",
  eyebrow: "LET’S START WITH YOUR TASK",
  title: "Order a project",
  lead: "Three ways to start — pick the one that suits you. Artem names the price and timing himself after reading the task.",
  tabsLabel: "Way to get in touch",
  tabs: { form: "Request", estimate: "AI estimate", contacts: "Contacts" },
  tabHints: {
    form: "A short form, sent to Telegram",
    estimate: "An assistant helps describe the task",
    contacts: "Email, phone, platforms",
  },
  form: {
    label: "Request form",
    asideLabel: "What happens next",
    next: "What happens next",
    unsure: "Not sure how to describe it?",
    unsureText:
      "The AI assistant asks clarifying questions and drafts a project description that you can send straight from there.",
    unsureLink: "AI estimate",
    demo: "Want to see what it looks like first?",
    demoLink: "Demo on test data ↗",
  },
  estimate: {
    honesty: [
      "The assistant is a language model (DeepSeek via OpenRouter), not Artem. It does not name prices or deadlines and promises nothing on his behalf.",
      "The site does not store the conversation: it lives in this tab and disappears on reload. The text goes to the model, and Artem gets only what you send yourself.",
    ],
    secrets: "Do not write passwords, keys or payment details. Details are in the",
    privacy: "privacy policy",
  },
  contacts: {
    direct: "Contact directly",
    platforms: "Other platforms",
    resume: "Resume ↗",
    programs: "My programs ↗",
    note:
      "A request from the form goes to Artem in Telegram and is not stored on the site; email, phone and Freelancehunt are fallbacks if the form is unavailable. Details are in the",
    privacy: "privacy policy",
  },
  copyEmail: { button: "Copy email", done: "Address copied", failed: "Could not copy. Select the address by hand." },
};

export const orderCopy: Record<Locale, OrderCopy> = { ru, uk, en };
