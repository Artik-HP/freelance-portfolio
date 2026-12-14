import type { Locale } from "@/i18n/config";

// Texts of the "practice" pages: /ai-lab, /code and /playground.

const ru = {
  aiLab: {
    metaTitle: "AI Lab",
    metaDescription: "Как AI-инструменты встроены в рабочий процесс — честно, без имитации готового AI-продукта.",
    eyebrow: "БЕЗ ИМИТАЦИИ",
    title: "Как я работаю с AI",
    lead: "Здесь честно — без выдуманных цифр и без AI, который притворяется тем, чем не является. Ниже — как AI-инструменты реально встроены в процесс разработки, а плавающий чат в углу экрана (на любой странице сайта) — отдельная, по-настоящему рабочая вещь: подробнее о нём чуть ниже.",
    intro:
      "Codex и Claude Code — часть рабочего процесса на этом сайте и в демонстрационных проектах. Они помогают быстрее проходить рутинные шаги: разметку, повторяющуюся логику, черновые варианты текста. Финальное решение и ответственность за него — всегда моя: код читается, тестируется и проверяется вручную на реальных сценариях, прежде чем считается готовым.",
    loopTitle: "Цикл проверки",
    loop: [
      ["Задача", "Формулирую конкретную, проверяемую задачу: что должно измениться в коде и как я пойму, что это сделано правильно."],
      ["Промпт ассистенту", "Описываю задачу и контекст Codex или Claude Code — с ограничениями, которые важны для проекта (стек, конвенции, что нельзя ломать)."],
      ["Черновой результат", "Получаю первую версию решения. Она ускоряет рутину, но не считается готовой без проверки."],
      ["Ручная проверка", "Читаю код построчно, прогоняю сценарии в браузере, запускаю lint, typecheck и тесты. Это шаг, который не делегируется."],
    ] as [string, string][],
    chatTitle: "Чат в углу экрана",
    chatBefore:
      "Кнопка чата, доступная на любой странице сайта, — не Артём и не заранее написанные ответы. Это реальный вызов языковой модели DeepSeek через API-провайдера",
    chatAfter:
      ", и с ней можно поговорить не только о сайте — она отвечает на любые темы, как обычный чат. При этом модель знает этот сайт: в её инструкцию автоматически подставляется тот же текст, что показан на страницах, — услуги, проекты, навыки, резюме и карта всех разделов, а также адрес и язык страницы, которую вы сейчас открыли. Поэтому на вопросы о сайте она отвечает точно и может дать ссылку на нужный раздел. Но это не Артём: о его реальных ценах и сроках она ничего не выдумывает, заказы не принимает и от его имени ничего не обещает — договориться можно только напрямую. Как и любая языковая модель, может ошибаться. Переписка нигде не сохраняется на сервере: она живёт только в открытой вкладке браузера и пропадает при перезагрузке страницы.",
    code: "Смотреть реальный код ↗",
    playground: "Живые эксперименты ↗",
  },
  code: {
    metaTitle: "Код",
    metaDescription: "Реальные фрагменты кода из этого репозитория, а не выдуманная статистика GitHub.",
    eyebrow: "РЕАЛЬНЫЙ КОД",
    title: "Код",
    lead: "Без выдуманной статистики коммитов — два настоящих фрагмента из этого репозитория, каждый честно объяснён.",
    glowTitle: "Плавное свечение без лишней работы",
    glowText: [
      "Позиция свечения курсора (",
      ") пишется прямо в DOM через ref на каждый",
      ", а не через React state — иначе на каждый пиксель движения мыши был бы ре-рендер. Цикл сам останавливается, как только свечение догнало курсор, вместо бесконечного расчёта вхолостую.",
    ] as [string, string, string],
    bugTitle: "Найденный баг: пустые ответы от AI",
    bugText:
      "Чат-виджет и ассистент оценки используют reasoning-модель DeepSeek через OpenRouter. Без флага ниже модель иногда тратила весь лимит токенов на скрытое «размышление» и возвращала пустой ответ — обнаружилось при живом тестировании, не в теории.",
    github: "Профиль на GitHub ↗",
    repos: "Открытые репозитории ↗",
  },
  playground: {
    metaTitle: "Песочница",
    metaDescription: "Настоящие работающие UI-эксперименты — не скриншоты, а живой код.",
    eyebrow: "БЕЗ СКРИНШОТОВ",
    title: "Живые эксперименты",
    lead: "Никаких скриншотов — всё ниже работает прямо на этой странице. Наведите курсор и попробуйте.",
    items: [
      ["Магнитная кнопка", "Кнопка слегка тянется к курсору."],
      ["Курсорное свечение", "Свечение следует за курсором внутри панели."],
      ["Наклон карточки", "3D-наклон карточки по позиции курсора."],
      ["Генератор градиента", "Настройте градиент и скопируйте готовый CSS."],
    ] as [string, string][],
    code: "Смотреть реальный код ↗",
    hoverMe: "Наведи на меня",
    moveHere: "двигай курсором здесь",
    hover: "наведи курсор",
    angle: "Угол",
    color1: "Первый цвет градиента",
    color2: "Второй цвет градиента",
    copied: "Скопировано",
    copy: "Скопировать CSS",
  },
};

export type LabCopy = typeof ru;

const uk: LabCopy = {
  aiLab: {
    metaTitle: "AI Lab",
    metaDescription: "Як AI-інструменти вбудовано в робочий процес — чесно, без імітації готового AI-продукту.",
    eyebrow: "БЕЗ ІМІТАЦІЇ",
    title: "Як я працюю з AI",
    lead: "Тут чесно — без вигаданих цифр і без AI, який удає те, чим не є. Нижче — як AI-інструменти справді вбудовано в процес розробки, а плаваючий чат у кутку екрана (на будь-якій сторінці сайту) — окрема, по-справжньому робоча річ: докладніше про нього трохи нижче.",
    intro:
      "Codex і Claude Code — частина робочого процесу на цьому сайті та в демонстраційних проєктах. Вони допомагають швидше проходити рутинні кроки: розмітку, повторювану логіку, чорнові варіанти тексту. Остаточне рішення й відповідальність за нього — завжди мої: код читається, тестується й перевіряється вручну на реальних сценаріях, перш ніж вважається готовим.",
    loopTitle: "Цикл перевірки",
    loop: [
      ["Задача", "Формулюю конкретну задачу, яку можна перевірити: що має змінитися в коді і як я зрозумію, що це зроблено правильно."],
      ["Промпт асистенту", "Описую задачу й контекст Codex або Claude Code — з обмеженнями, важливими для проєкту (стек, конвенції, що не можна ламати)."],
      ["Чорновий результат", "Отримую першу версію рішення. Вона пришвидшує рутину, але не вважається готовою без перевірки."],
      ["Ручна перевірка", "Читаю код рядок за рядком, проганяю сценарії в браузері, запускаю lint, typecheck і тести. Цей крок не делегується."],
    ],
    chatTitle: "Чат у кутку екрана",
    chatBefore:
      "Кнопка чату, доступна на будь-якій сторінці сайту, — не Артем і не заздалегідь написані відповіді. Це справжній виклик мовної моделі DeepSeek через API-провайдера",
    chatAfter:
      ", і з нею можна поговорити не лише про сайт — вона відповідає на будь-які теми, як звичайний чат. Водночас модель знає цей сайт: у її інструкцію автоматично підставляється той самий текст, що показаний на сторінках, — послуги, проєкти, навички, резюме й карта всіх розділів, а також адреса й мова сторінки, яку ви зараз відкрили. Тому на запитання про сайт вона відповідає точно й може дати посилання на потрібний розділ. Але це не Артем: про його реальні ціни й строки вона нічого не вигадує, замовлень не приймає й від його імені нічого не обіцяє — домовитися можна лише напряму. Як і будь-яка мовна модель, може помилятися. Листування ніде не зберігається на сервері: воно живе лише у відкритій вкладці браузера й зникає після перезавантаження сторінки.",
    code: "Переглянути справжній код ↗",
    playground: "Живі експерименти ↗",
  },
  code: {
    metaTitle: "Код",
    metaDescription: "Справжні фрагменти коду з цього репозиторію, а не вигадана статистика GitHub.",
    eyebrow: "СПРАВЖНІЙ КОД",
    title: "Код",
    lead: "Без вигаданої статистики комітів — два справжні фрагменти з цього репозиторію, кожен чесно пояснений.",
    glowTitle: "Плавне світіння без зайвої роботи",
    glowText: [
      "Позиція світіння курсора (",
      ") записується просто в DOM через ref на кожен",
      ", а не через React state — інакше на кожен піксель руху миші був би ререндер. Цикл сам зупиняється, щойно світіння наздогнало курсор, замість нескінченного обчислення вхолосту.",
    ],
    bugTitle: "Знайдений баг: порожні відповіді від AI",
    bugText:
      "Чат-віджет і асистент оцінки використовують reasoning-модель DeepSeek через OpenRouter. Без прапорця нижче модель іноді витрачала весь ліміт токенів на приховане «міркування» й повертала порожню відповідь — це виявилося під час живого тестування, а не в теорії.",
    github: "Профіль на GitHub ↗",
    repos: "Відкриті репозиторії ↗",
  },
  playground: {
    metaTitle: "Пісочниця",
    metaDescription: "Справжні робочі UI-експерименти — не скриншоти, а живий код.",
    eyebrow: "БЕЗ СКРИНШОТІВ",
    title: "Живі експерименти",
    lead: "Жодних скриншотів — усе нижче працює просто на цій сторінці. Наведіть курсор і спробуйте.",
    items: [
      ["Магнітна кнопка", "Кнопка злегка тягнеться до курсора."],
      ["Світіння курсора", "Світіння йде за курсором усередині панелі."],
      ["Нахил картки", "3D-нахил картки за позицією курсора."],
      ["Генератор градієнта", "Налаштуйте градієнт і скопіюйте готовий CSS."],
    ],
    code: "Переглянути справжній код ↗",
    hoverMe: "Наведи на мене",
    moveHere: "рухай курсором тут",
    hover: "наведи курсор",
    angle: "Кут",
    color1: "Перший колір градієнта",
    color2: "Другий колір градієнта",
    copied: "Скопійовано",
    copy: "Скопіювати CSS",
  },
};

const en: LabCopy = {
  aiLab: {
    metaTitle: "AI Lab",
    metaDescription: "How AI tools are part of the workflow — honestly, without imitating a finished AI product.",
    eyebrow: "NO IMITATION",
    title: "How I work with AI",
    lead: "Honestly here — no invented numbers and no AI pretending to be what it is not. Below is how AI tools are really part of the development process; the floating chat in the corner of the screen (on any page of the site) is a separate, genuinely working thing — more about it below.",
    intro:
      "Codex and Claude Code are part of the workflow on this site and in the demo projects. They help get through routine steps faster: markup, repetitive logic, draft text. The final decision and the responsibility for it are always mine: the code is read, tested and checked by hand on real scenarios before it counts as done.",
    loopTitle: "The review loop",
    loop: [
      ["Task", "I state a concrete, checkable task: what should change in the code and how I will know it is done right."],
      ["Prompt to the assistant", "I describe the task and context to Codex or Claude Code — with the constraints that matter for the project (stack, conventions, what must not break)."],
      ["Draft result", "I get a first version of the solution. It speeds up the routine, but it does not count as done without review."],
      ["Manual review", "I read the code line by line, run the scenarios in the browser, run lint, typecheck and the tests. This step is never delegated."],
    ],
    chatTitle: "The chat in the corner",
    chatBefore:
      "The chat button, available on every page of the site, is not Artem and not pre-written answers. It is a real call to the DeepSeek language model through the API provider",
    chatAfter:
      ", and you can talk to it about anything, not only the site — it answers on any topic, like an ordinary chat. At the same time the model knows this site: its instructions automatically include the same text the pages show — services, projects, skills, the resume and a map of all sections, plus the address and language of the page you have open. So it answers questions about the site accurately and can link to the right section. But it is not Artem: it invents nothing about his real prices and timing, takes no orders and promises nothing on his behalf — arrangements are made only directly. Like any language model, it can be wrong. The conversation is not stored on the server: it lives only in the open browser tab and disappears when the page reloads.",
    code: "See real code ↗",
    playground: "Live experiments ↗",
  },
  code: {
    metaTitle: "Code",
    metaDescription: "Real code fragments from this repository, not invented GitHub statistics.",
    eyebrow: "REAL CODE",
    title: "Code",
    lead: "No invented commit statistics — two real fragments from this repository, each explained honestly.",
    glowTitle: "A smooth glow without wasted work",
    glowText: [
      "The position of the cursor glow (",
      ") is written straight to the DOM through a ref on every",
      ", not through React state — otherwise every pixel of mouse movement would cause a re-render. The loop stops by itself once the glow has caught up with the cursor, instead of computing forever for nothing.",
    ],
    bugTitle: "A bug found: empty answers from the AI",
    bugText:
      "The chat widget and the estimate assistant use DeepSeek’s reasoning model through OpenRouter. Without the flag below, the model sometimes spent its whole token limit on hidden “reasoning” and returned an empty answer — this came up in live testing, not in theory.",
    github: "GitHub profile ↗",
    repos: "Public repositories ↗",
  },
  playground: {
    metaTitle: "Playground",
    metaDescription: "Real working UI experiments — not screenshots, live code.",
    eyebrow: "NO SCREENSHOTS",
    title: "Live experiments",
    lead: "No screenshots — everything below works right on this page. Hover and try it.",
    items: [
      ["Magnetic button", "The button pulls slightly towards the cursor."],
      ["Cursor glow", "The glow follows the cursor inside the panel."],
      ["Card tilt", "A 3D tilt of the card from the cursor position."],
      ["Gradient generator", "Tune a gradient and copy the ready CSS."],
    ],
    code: "See real code ↗",
    hoverMe: "Hover over me",
    moveHere: "move the cursor here",
    hover: "hover here",
    angle: "Angle",
    color1: "First gradient colour",
    color2: "Second gradient colour",
    copied: "Copied",
    copy: "Copy CSS",
  },
};

export const labCopy: Record<Locale, LabCopy> = { ru, uk, en };
