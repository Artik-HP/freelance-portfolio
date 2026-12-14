import type { Locale } from "@/i18n/config";
import type { DeadlineId, LeadFailureReason, ProjectTypeId } from "@/lib/leads/options";

// Texts of the order form (src/components/lead-form.tsx), its dialog
// (order-button.tsx), the validation messages (src/lib/leads/schema.ts) and
// the delivery outcomes (src/lib/actions/lead.ts), in the visitor's language.
// The message that reaches the owner in Telegram stays in Russian
// (src/lib/leads/format.ts) and says which language the visitor used.

type LeadDictionary = {
  projectTypes: Record<ProjectTypeId, string>;
  deadlines: Record<DeadlineId, string>;
  failures: Record<LeadFailureReason, string>;
  validation: {
    nameEmpty: string;
    nameShort: string;
    nameLong: (max: number) => string;
    contactEmpty: string;
    contactLong: (max: number) => string;
    contactFormat: string;
    projectType: string;
    descriptionEmpty: string;
    descriptionShort: (min: number) => string;
    descriptionLong: (max: number) => string;
    deadline: string;
    budgetLong: (max: number) => string;
    consent: string;
  };
  form: {
    sentDuplicateTitle: string;
    sentTitle: string;
    sentDuplicate: string;
    sent: string;
    whileWaiting: string;
    demo: string;
    or: string;
    process: string;
    close: string;
    another: string;
    honeypot: string;
    checkFields: string;
    name: string;
    namePlaceholder: string;
    contact: string;
    contactPlaceholder: string;
    projectType: string;
    choose: string;
    briefLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    deadline: string;
    budget: string;
    budgetPlaceholder: string;
    consentBefore: string;
    consentLink: string;
    sending: string;
    send: string;
    fineprint: string;
    notChosen: string;
    textOrder: string;
    textEstimate: string;
    textName: string;
    textContact: string;
    textType: string;
    textBudget: string;
    mailSubject: string;
    copied: string;
    copyFailed: string;
    mail: (email: string) => string;
    copy: string;
    call: (phone: string) => string;
    freelancehunt: string;
  };
  dialog: {
    title: string;
    close: string;
    intro: string;
  };
};

const ru: LeadDictionary = {
  projectTypes: {
    website: "Сайт или лендинг",
    "telegram-bot": "Telegram-бот",
    "excel-agent": "Excel-агент: автоматизация таблиц",
    "ai-assistant": "AI-ассистент",
    server: "Сервер, домен, деплой",
    other: "Другое",
  },
  deadlines: {
    unknown: "Пока не знаю",
    asap: "Срочно, в ближайшие 2 недели",
    month: "В течение месяца",
    quarter: "В течение 1–3 месяцев",
  },
  failures: {
    not_configured:
      "Приём заявок через сайт ещё не подключён, поэтому заявка не отправлена. Напишите напрямую — контакты ниже.",
    delivery: "Не удалось доставить заявку. Попробуйте ещё раз через минуту или напишите напрямую.",
    rate_limited: "С вашего адреса отправлено слишком много заявок. Попробуйте позже или напишите напрямую.",
    too_fast: "Форма отправилась слишком быстро. Проверьте поля и нажмите «Отправить» ещё раз.",
    suspicious: "Не удалось отправить заявку. Напишите напрямую — контакты ниже.",
  },
  validation: {
    nameEmpty: "Введите имя.",
    nameShort: "Имя слишком короткое.",
    nameLong: (max) => `Имя длиннее ${max} символов.`,
    contactEmpty: "Укажите, как с вами связаться.",
    contactLong: (max) => `Контакт длиннее ${max} символов.`,
    contactFormat: "Нужен Telegram (@имя), email или телефон с кодом страны.",
    projectType: "Выберите тип проекта.",
    descriptionEmpty: "Опишите задачу.",
    descriptionShort: (min) => `Опишите задачу подробнее: хотя бы пару предложений (от ${min} символов).`,
    descriptionLong: (max) => `Описание длиннее ${max} символов.`,
    deadline: "Выберите срок из списка.",
    budgetLong: (max) => `Бюджет длиннее ${max} символов.`,
    consent: "Нужно согласие на передачу заявки.",
  },
  form: {
    sentDuplicateTitle: "Эта заявка уже отправлена",
    sentTitle: "Заявка отправлена",
    sentDuplicate: "Такая же заявка отправлена несколько минут назад — повторно она не уходит, дубль Артёму не нужен.",
    sent: "Артём получит её в Telegram и свяжется с вами по контакту, который вы указали.",
    whileWaiting: "Пока ждёте — можно посмотреть",
    demo: "демонстрацию",
    or: "или",
    process: "как проходит работа",
    close: "Закрыть",
    another: "Отправить ещё одну заявку",
    honeypot: "Не заполняйте это поле",
    checkFields: "Проверьте отмеченные поля — заявка пока не отправлена.",
    name: "Как вас зовут",
    namePlaceholder: "Например, Анна",
    contact: "Как с вами связаться",
    contactPlaceholder: "@username, email или телефон",
    projectType: "Что нужно сделать",
    choose: "Выберите…",
    briefLabel: "Предварительное описание проекта (можно править)",
    descriptionLabel: "Опишите задачу",
    descriptionPlaceholder:
      "Что должно получиться, для кого, какие файлы и сервисы участвуют. Чем подробнее, тем точнее оценка.",
    deadline: "Когда нужно",
    budget: "Бюджет (необязательно)",
    budgetPlaceholder: "Например, до 30 000 ₽",
    consentBefore:
      "Согласен(на) на передачу этой заявки Артёму через Telegram и на её обработку, чтобы он мог мне ответить. Подробнее — в",
    consentLink: "политике конфиденциальности",
    sending: "Отправляем…",
    send: "Отправить заявку",
    fineprint: "Без регистрации и оплаты. Сайт заявку не хранит: она сразу уходит в Telegram.",
    notChosen: "не выбран",
    textOrder: "Заявка на разработку",
    textEstimate: "Заявка после расчёта стоимости",
    textName: "Имя",
    textContact: "Связь",
    textType: "Тип проекта",
    textBudget: "Бюджет",
    mailSubject: "Заявка с сайта-портфолио",
    copied: "Текст заявки скопирован.",
    copyFailed: "Не удалось скопировать — выделите текст в форме вручную.",
    mail: (email) => `Написать письмом (${email})`,
    copy: "Скопировать текст заявки",
    call: (phone) => `Позвонить: ${phone}`,
    freelancehunt: "Написать на Freelancehunt ↗",
  },
  dialog: {
    title: "Заказать разработку",
    close: "Закрыть окно",
    intro:
      "Опишите задачу своими словами — заявка придёт Артёму в Telegram. Цену и сроки обсуждают после того, как он прочитает описание.",
  },
};

const uk: LeadDictionary = {
  projectTypes: {
    website: "Сайт або лендинг",
    "telegram-bot": "Telegram-бот",
    "excel-agent": "Excel-агент: автоматизація таблиць",
    "ai-assistant": "AI-асистент",
    server: "Сервер, домен, деплой",
    other: "Інше",
  },
  deadlines: {
    unknown: "Поки не знаю",
    asap: "Терміново, найближчі 2 тижні",
    month: "Протягом місяця",
    quarter: "Протягом 1–3 місяців",
  },
  failures: {
    not_configured:
      "Прийом заявок через сайт ще не підключено, тому заявку не надіслано. Напишіть напряму — контакти нижче.",
    delivery: "Не вдалося доставити заявку. Спробуйте ще раз за хвилину або напишіть напряму.",
    rate_limited: "З вашої адреси надіслано забагато заявок. Спробуйте пізніше або напишіть напряму.",
    too_fast: "Форму надіслано надто швидко. Перевірте поля й натисніть «Надіслати» ще раз.",
    suspicious: "Не вдалося надіслати заявку. Напишіть напряму — контакти нижче.",
  },
  validation: {
    nameEmpty: "Введіть ім’я.",
    nameShort: "Ім’я надто коротке.",
    nameLong: (max) => `Ім’я довше за ${max} символів.`,
    contactEmpty: "Вкажіть, як із вами зв’язатися.",
    contactLong: (max) => `Контакт довший за ${max} символів.`,
    contactFormat: "Потрібен Telegram (@ім’я), email або телефон із кодом країни.",
    projectType: "Виберіть тип проєкту.",
    descriptionEmpty: "Опишіть задачу.",
    descriptionShort: (min) => `Опишіть задачу докладніше: хоча б пару речень (від ${min} символів).`,
    descriptionLong: (max) => `Опис довший за ${max} символів.`,
    deadline: "Виберіть строк зі списку.",
    budgetLong: (max) => `Бюджет довший за ${max} символів.`,
    consent: "Потрібна згода на передавання заявки.",
  },
  form: {
    sentDuplicateTitle: "Цю заявку вже надіслано",
    sentTitle: "Заявку надіслано",
    sentDuplicate: "Таку саму заявку надіслано кілька хвилин тому — повторно вона не йде, дубль Артему не потрібен.",
    sent: "Артем отримає її в Telegram і зв’яжеться з вами за контактом, який ви вказали.",
    whileWaiting: "Поки чекаєте — можна переглянути",
    demo: "демонстрацію",
    or: "або",
    process: "як відбувається робота",
    close: "Закрити",
    another: "Надіслати ще одну заявку",
    honeypot: "Не заповнюйте це поле",
    checkFields: "Перевірте позначені поля — заявку поки не надіслано.",
    name: "Як вас звати",
    namePlaceholder: "Наприклад, Анна",
    contact: "Як із вами зв’язатися",
    contactPlaceholder: "@username, email або телефон",
    projectType: "Що потрібно зробити",
    choose: "Виберіть…",
    briefLabel: "Попередній опис проєкту (можна редагувати)",
    descriptionLabel: "Опишіть задачу",
    descriptionPlaceholder:
      "Що має вийти, для кого, які файли й сервіси задіяні. Що докладніше, то точніша оцінка.",
    deadline: "Коли потрібно",
    budget: "Бюджет (необов’язково)",
    budgetPlaceholder: "Наприклад, до 15 000 грн",
    consentBefore:
      "Погоджуюся на передавання цієї заявки Артему через Telegram і на її обробку, щоб він міг мені відповісти. Докладніше — у",
    consentLink: "політиці конфіденційності",
    sending: "Надсилаємо…",
    send: "Надіслати заявку",
    fineprint: "Без реєстрації та оплати. Сайт заявку не зберігає: вона одразу йде в Telegram.",
    notChosen: "не вибрано",
    textOrder: "Заявка на розробку",
    textEstimate: "Заявка після розрахунку вартості",
    textName: "Ім’я",
    textContact: "Зв’язок",
    textType: "Тип проєкту",
    textBudget: "Бюджет",
    mailSubject: "Заявка із сайту-портфоліо",
    copied: "Текст заявки скопійовано.",
    copyFailed: "Не вдалося скопіювати — виділіть текст у формі вручну.",
    mail: (email) => `Написати листом (${email})`,
    copy: "Скопіювати текст заявки",
    call: (phone) => `Зателефонувати: ${phone}`,
    freelancehunt: "Написати на Freelancehunt ↗",
  },
  dialog: {
    title: "Замовити розробку",
    close: "Закрити вікно",
    intro:
      "Опишіть задачу своїми словами — заявка надійде Артему в Telegram. Ціну й строки обговорюють після того, як він прочитає опис.",
  },
};

const en: LeadDictionary = {
  projectTypes: {
    website: "Website or landing page",
    "telegram-bot": "Telegram bot",
    "excel-agent": "Excel agent: spreadsheet automation",
    "ai-assistant": "AI assistant",
    server: "Server, domain, deployment",
    other: "Something else",
  },
  deadlines: {
    unknown: "Not sure yet",
    asap: "Urgent, within 2 weeks",
    month: "Within a month",
    quarter: "Within 1–3 months",
  },
  failures: {
    not_configured:
      "Order requests through the site are not connected yet, so your request was not sent. Please write directly — contacts below.",
    delivery: "The request could not be delivered. Try again in a minute or write directly.",
    rate_limited: "Too many requests were sent from your address. Try later or write directly.",
    too_fast: "The form was sent too quickly. Check the fields and press “Send” again.",
    suspicious: "The request could not be sent. Please write directly — contacts below.",
  },
  validation: {
    nameEmpty: "Enter your name.",
    nameShort: "The name is too short.",
    nameLong: (max) => `The name is longer than ${max} characters.`,
    contactEmpty: "Tell me how to reach you.",
    contactLong: (max) => `The contact is longer than ${max} characters.`,
    contactFormat: "Use a Telegram handle (@name), an email or a phone number with the country code.",
    projectType: "Choose a project type.",
    descriptionEmpty: "Describe the task.",
    descriptionShort: (min) => `Describe the task in more detail: at least a couple of sentences (${min}+ characters).`,
    descriptionLong: (max) => `The description is longer than ${max} characters.`,
    deadline: "Choose a timeframe from the list.",
    budgetLong: (max) => `The budget is longer than ${max} characters.`,
    consent: "Consent to pass on the request is required.",
  },
  form: {
    sentDuplicateTitle: "This request was already sent",
    sentTitle: "Request sent",
    sentDuplicate: "The same request was sent a few minutes ago — it is not sent again, Artem doesn’t need a duplicate.",
    sent: "Artem will get it in Telegram and contact you using the contact you gave.",
    whileWaiting: "While you wait, you can watch the",
    demo: "demo",
    or: "or see",
    process: "how the work goes",
    close: "Close",
    another: "Send another request",
    honeypot: "Do not fill in this field",
    checkFields: "Check the marked fields — the request has not been sent yet.",
    name: "Your name",
    namePlaceholder: "For example, Anna",
    contact: "How to reach you",
    contactPlaceholder: "@username, email or phone",
    projectType: "What needs to be done",
    choose: "Choose…",
    briefLabel: "Draft project description (you can edit it)",
    descriptionLabel: "Describe the task",
    descriptionPlaceholder:
      "What the result should be, who it is for, which files and services are involved. The more detail, the more accurate the estimate.",
    deadline: "When you need it",
    budget: "Budget (optional)",
    budgetPlaceholder: "For example, up to $500",
    consentBefore:
      "I agree that this request is passed to Artem via Telegram and processed so that he can reply to me. Details are in the",
    consentLink: "privacy policy",
    sending: "Sending…",
    send: "Send request",
    fineprint: "No sign-up and no payment. The site does not store the request: it goes straight to Telegram.",
    notChosen: "not chosen",
    textOrder: "Development request",
    textEstimate: "Request after a cost estimate",
    textName: "Name",
    textContact: "Contact",
    textType: "Project type",
    textBudget: "Budget",
    mailSubject: "Request from the portfolio site",
    copied: "The request text was copied.",
    copyFailed: "Could not copy — select the text in the form by hand.",
    mail: (email) => `Send an email (${email})`,
    copy: "Copy the request text",
    call: (phone) => `Call: ${phone}`,
    freelancehunt: "Write on Freelancehunt ↗",
  },
  dialog: {
    title: "Order development",
    close: "Close the window",
    intro:
      "Describe the task in your own words — the request will reach Artem in Telegram. Price and timing are discussed after he reads the description.",
  },
};

export const leadCopy: Record<Locale, LeadDictionary> = { ru, uk, en };
