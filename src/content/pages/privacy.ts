import type { Locale } from "@/i18n/config";

// /privacy in three languages. `{email}` in a paragraph is replaced with the
// owner's address from src/content/profile.ts. Keep the three versions saying
// the same thing: when one changes, change all three and the date.

export interface PrivacySection {
  title: string;
  paragraphs: string[];
}

export interface PrivacyCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  notTitle: string;
  not: string[];
  sections: PrivacySection[];
  questionsTitle: string;
  questions: string;
  contactsLink: string;
  updated: string;
}

const ru: PrivacyCopy = {
  metaTitle: "Политика конфиденциальности",
  metaDescription:
    "Какие данные затрагивает сайт-портфолио: заявка на разработку, чат и ИИ-оценка проекта, аккаунты, аналитика.",
  eyebrow: "ПРАВОВАЯ ИНФОРМАЦИЯ",
  title: "Политика конфиденциальности",
  lead: "Этот сайт — портфолио веб-разработчика. Ниже честно перечислено, какие данные он затрагивает и какие — нет.",
  notTitle: "Чего сайт не делает",
  not: [
    "Не принимает платежи и не просит платёжные данные.",
    "Не использует рекламные cookie и не строит профиль посетителя.",
    "Не хранит у себя заявки и переписку с ИИ-ассистентами (подробнее — ниже).",
  ],
  sections: [
    {
      title: "Заявка на разработку",
      paragraphs: [
        "Форма заявки (окно «Заказать разработку» и вкладка «Заявка» на странице /order) собирает то, что вы в неё вписали: имя, контакт для ответа (Telegram, email или телефон), тип проекта, описание задачи, срок и бюджет — если вы их указали, — а также язык страницы, с которой вы пишете (русский, украинский или английский), чтобы ответить вам на нём. Отправка — только по вашей кнопке и только после отметки о согласии. Заявка уходит владельцу сайта одним сообщением через Telegram Bot API и попадает в его Telegram; сам сайт её не сохраняет — ни в базе данных, ни в журналах. Если доставить сообщение не удалось, сайт говорит об этом прямо и не изображает успех. Telegram, как сервис, обрабатывает сообщение по собственным правилам.",
        "Чтобы заявку не заспамили и не продублировали, сервер в оперативной памяти на время до часа держит счётчик заявок с вашего адреса и на 10 минут — односторонний отпечаток (хеш) отправленной заявки; текста заявки в них нет, а сами счётчики пропадают при перезапуске сервера. Слишком быстрые отправки отбрасываются.",
        "Удалить или уточнить заявку можно письмом на {email}: владелец удалит сообщение из своего Telegram.",
      ],
    },
    {
      title: "Чат с ИИ и оценка проекта",
      paragraphs: [
        "Текст, который вы отправляете в чат-виджет или ассистенту на вкладке «Оценка с ИИ» (/order#estimate), пересылается языковой модели DeepSeek через сервис OpenRouter, чтобы получить ответ, — это те места на сайте, где введённый текст уходит третьей стороне. Вместе с сообщением передаются адрес и язык страницы сайта, на которой вы находитесь (например, /resume); сама модель получает в инструкции только общедоступный текст этого сайта. Сервер сайта историю переписки не хранит и нигде не сохраняет: она живёт только в открытой вкладке браузера и пропадает при перезагрузке страницы. Не пишите ни в чат, ни ассистенту пароли, ключи доступа и данные, которые не хотели бы передавать провайдеру модели. Описание проекта, которое ассистент составил по вашим ответам, уходит владельцу только если вы сами нажали «Отправить заявку» — на условиях раздела выше.",
      ],
    },
    {
      title: "Аккаунты",
      paragraphs: [
        "Регистрация необязательна. Если вы её проходите, в базе данных (Neon Postgres) сохраняются никнейм, email и хеш пароля (bcrypt) — сам пароль нигде не хранится. После входа браузер получает служебный cookie сессии (Auth.js) — он нужен только чтобы сайт узнавал вас между страницами.",
      ],
    },
    {
      title: "Язык сайта",
      paragraphs: [
        "Язык выбирается адресом страницы (без префикса — русский, /uk — украинский, /en — английский). Выбор не записывается ни в cookie, ни в хранилище браузера.",
      ],
    },
    {
      title: "Аналитика",
      paragraphs: [
        "Подключена Vercel Analytics — считает количество посещений и переходов между страницами в агрегированном виде, без cookie и без сбора данных, идентифицирующих конкретного посетителя.",
      ],
    },
    {
      title: "Внешние ссылки",
      paragraphs: [
        "Ссылки на email, GitHub и Freelancehunt открывают внешние сервисы с собственными правилами обработки данных — политика этого сайта на них не распространяется. То же касается репозиториев с реальными проектами и их веб-версий: сами эти сервисы (Telegram, OpenRouter и другие) находятся вне ответственности этого сайта.",
      ],
    },
    {
      title: "Демонстрационные ролики",
      paragraphs: [
        "Ролики на странице /demo — сценарии на вымышленных тестовых данных. Они не содержат ничьих персональных данных и не являются записью работы систем клиентов.",
      ],
    },
    {
      title: "Хостинг",
      paragraphs: [
        "Как и большинство хостингов, сервер, на котором размещён сайт, может вести стандартные технические журналы запросов (адрес, время, страница) в целях безопасности и работоспособности.",
      ],
    },
  ],
  questionsTitle: "Вопросы",
  questions: "Если у вас есть вопрос об этой странице, напишите на {email}, либо посмотрите все способы связи на",
  contactsLink: "странице контактов",
  updated: "Обновлено: 14 декабря 2026.",
};

const uk: PrivacyCopy = {
  metaTitle: "Політика конфіденційності",
  metaDescription:
    "Які дані зачіпає сайт-портфоліо: заявка на розробку, чат і ШІ-оцінка проєкту, акаунти, аналітика.",
  eyebrow: "ПРАВОВА ІНФОРМАЦІЯ",
  title: "Політика конфіденційності",
  lead: "Цей сайт — портфоліо веброзробника. Нижче чесно перелічено, які дані він зачіпає, а які — ні.",
  notTitle: "Чого сайт не робить",
  not: [
    "Не приймає платежі й не просить платіжних даних.",
    "Не використовує рекламні cookie й не будує профіль відвідувача.",
    "Не зберігає в себе заявки й листування з ШІ-асистентами (докладніше — нижче).",
  ],
  sections: [
    {
      title: "Заявка на розробку",
      paragraphs: [
        "Форма заявки (вікно «Замовити розробку» й вкладка «Заявка» на сторінці /order) збирає те, що ви в неї вписали: ім’я, контакт для відповіді (Telegram, email або телефон), тип проєкту, опис задачі, строк і бюджет — якщо ви їх указали, — а також мову сторінки, з якої ви пишете (російська, українська чи англійська), щоб відповісти вам нею. Надсилання — лише вашою кнопкою й лише після позначки про згоду. Заявка йде власнику сайту одним повідомленням через Telegram Bot API й потрапляє в його Telegram; сам сайт її не зберігає — ні в базі даних, ні в журналах. Якщо доставити повідомлення не вдалося, сайт прямо про це каже й не вдає успіху. Telegram як сервіс обробляє повідомлення за власними правилами.",
        "Щоб заявку не заспамили й не продублювали, сервер в оперативній пам’яті на час до години тримає лічильник заявок із вашої адреси та на 10 хвилин — односторонній відбиток (хеш) надісланої заявки; тексту заявки в них немає, а самі лічильники зникають після перезапуску сервера. Надто швидкі надсилання відкидаються.",
        "Видалити або уточнити заявку можна листом на {email}: власник видалить повідомлення зі свого Telegram.",
      ],
    },
    {
      title: "Чат зі ШІ та оцінка проєкту",
      paragraphs: [
        "Текст, який ви надсилаєте в чат-віджет або асистенту на вкладці «Оцінка зі ШІ» (/order#estimate), пересилається мовній моделі DeepSeek через сервіс OpenRouter, щоб отримати відповідь, — це ті місця на сайті, де введений текст іде третій стороні. Разом із повідомленням передаються адреса й мова сторінки сайту, на якій ви перебуваєте (наприклад, /resume); сама модель отримує в інструкції лише загальнодоступний текст цього сайту. Сервер сайту історію листування не зберігає: вона живе лише у відкритій вкладці браузера й зникає після перезавантаження сторінки. Не пишіть ні в чат, ні асистенту паролі, ключі доступу й дані, які не хотіли б передавати провайдеру моделі. Опис проєкту, який асистент склав за вашими відповідями, іде власнику лише якщо ви самі натиснули «Надіслати заявку» — на умовах розділу вище.",
      ],
    },
    {
      title: "Акаунти",
      paragraphs: [
        "Реєстрація необов’язкова. Якщо ви її проходите, у базі даних (Neon Postgres) зберігаються нікнейм, email і хеш пароля (bcrypt) — сам пароль ніде не зберігається. Після входу браузер отримує службовий cookie сесії (Auth.js) — він потрібен лише для того, щоб сайт упізнавав вас між сторінками.",
      ],
    },
    {
      title: "Мова сайту",
      paragraphs: [
        "Мова обирається адресою сторінки (без префікса — російська, /uk — українська, /en — англійська). Вибір не записується ні в cookie, ні в сховище браузера.",
      ],
    },
    {
      title: "Аналітика",
      paragraphs: [
        "Підключено Vercel Analytics — вона рахує кількість відвідувань і переходів між сторінками в агрегованому вигляді, без cookie й без збирання даних, що ідентифікують конкретного відвідувача.",
      ],
    },
    {
      title: "Зовнішні посилання",
      paragraphs: [
        "Посилання на email, GitHub і Freelancehunt відкривають зовнішні сервіси з власними правилами обробки даних — політика цього сайту на них не поширюється. Те саме стосується репозиторіїв із реальними проєктами та їхніх вебверсій: самі ці сервіси (Telegram, OpenRouter та інші) перебувають поза відповідальністю цього сайту.",
      ],
    },
    {
      title: "Демонстраційні ролики",
      paragraphs: [
        "Ролики на сторінці /demo — сценарії на вигаданих тестових даних. Вони не містять нічиїх персональних даних і не є записом роботи систем клієнтів.",
      ],
    },
    {
      title: "Хостинг",
      paragraphs: [
        "Як і більшість хостингів, сервер, на якому розміщено сайт, може вести стандартні технічні журнали запитів (адреса, час, сторінка) з метою безпеки й працездатності.",
      ],
    },
  ],
  questionsTitle: "Запитання",
  questions: "Якщо у вас є запитання щодо цієї сторінки, напишіть на {email} або перегляньте всі способи зв’язку на",
  contactsLink: "сторінці контактів",
  updated: "Оновлено: 14 грудня 2026.",
};

const en: PrivacyCopy = {
  metaTitle: "Privacy policy",
  metaDescription:
    "What data this portfolio site touches: the development request, the chat and the AI project estimate, accounts, analytics.",
  eyebrow: "LEGAL INFORMATION",
  title: "Privacy policy",
  lead: "This site is a web developer’s portfolio. Below is an honest list of what data it touches and what it does not.",
  notTitle: "What the site does not do",
  not: [
    "It does not take payments or ask for payment details.",
    "It uses no advertising cookies and builds no visitor profile.",
    "It does not keep requests or conversations with the AI assistants (details below).",
  ],
  sections: [
    {
      title: "Development request",
      paragraphs: [
        "The request form (the “Order development” window and the “Request” tab on the /order page) collects what you typed into it: your name, a contact for the reply (Telegram, email or phone), the project type, the task description, the timeframe and budget — if you gave them — and the language of the page you write from (Russian, Ukrainian or English), so that the reply is in that language. It is sent only by your button and only after you tick the consent box. The request goes to the site owner as one message through the Telegram Bot API and lands in his Telegram; the site itself does not store it — neither in a database nor in logs. If the message could not be delivered, the site says so plainly and does not fake a success. Telegram, as a service, handles the message under its own rules.",
        "To keep the form from being spammed or duplicated, the server keeps in memory, for up to an hour, a counter of requests from your address and, for 10 minutes, a one-way fingerprint (hash) of the sent request; they contain no request text, and the counters disappear when the server restarts. Submissions that are too fast are rejected.",
        "To delete or correct a request, write to {email}: the owner will delete the message from his Telegram.",
      ],
    },
    {
      title: "AI chat and project estimate",
      paragraphs: [
        "The text you send to the chat widget or to the assistant on the “AI estimate” tab (/order#estimate) is passed to the DeepSeek language model through the OpenRouter service to get an answer — these are the places on the site where typed text goes to a third party. Together with a message, the address and language of the page you are on (for example, /resume) are sent; the model itself receives only this site’s public text in its instructions. The site’s server does not store the conversation anywhere: it lives only in the open browser tab and disappears when the page reloads. Do not write passwords, access keys or data you would not want to pass to the model provider in the chat or to the assistant. The project description the assistant drafted from your answers goes to the owner only if you press “Send request” yourself — on the terms of the section above.",
      ],
    },
    {
      title: "Accounts",
      paragraphs: [
        "Signing up is optional. If you do, the database (Neon Postgres) stores your username, email and a password hash (bcrypt) — the password itself is stored nowhere. After you sign in, the browser receives a session cookie (Auth.js) — it is needed only so the site recognises you between pages.",
      ],
    },
    {
      title: "Site language",
      paragraphs: [
        "The language is chosen by the page address (no prefix — Russian, /uk — Ukrainian, /en — English). The choice is not written to a cookie or to browser storage.",
      ],
    },
    {
      title: "Analytics",
      paragraphs: [
        "Vercel Analytics is enabled — it counts visits and page transitions in aggregate, without cookies and without collecting data that identifies an individual visitor.",
      ],
    },
    {
      title: "External links",
      paragraphs: [
        "Links to email, GitHub and Freelancehunt open external services with their own data rules — this site’s policy does not cover them. The same applies to the repositories of real projects and their web versions: those services themselves (Telegram, OpenRouter and others) are outside this site’s responsibility.",
      ],
    },
    {
      title: "Demo videos",
      paragraphs: [
        "The videos on the /demo page are scenarios on invented test data. They contain nobody’s personal data and are not recordings of clients’ systems.",
      ],
    },
    {
      title: "Hosting",
      paragraphs: [
        "Like most hosting, the server the site runs on may keep standard technical request logs (address, time, page) for security and reliability.",
      ],
    },
  ],
  questionsTitle: "Questions",
  questions: "If you have a question about this page, write to {email} or see all the ways to get in touch on the",
  contactsLink: "contacts page",
  updated: "Updated: 14 December 2026.",
};

export const privacyCopy: Record<Locale, PrivacyCopy> = { ru, uk, en };
