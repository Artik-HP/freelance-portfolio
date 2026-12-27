// The short video of each program (on /projects, /programs and the program's own
// page). They are genuine recordings of the programs at work, on invented test
// data — made by scripts/program-videos, which also turns the lines below into
// the subtitle files, so the page and the subtitles cannot differ.
//
// Every line says what is on screen during that step, nothing more. The step ids
// are the ones the scenarios in scripts/program-videos/scenarios write down.
// After changing a line run `npm run program-videos -- --captions`.
//
// Only types are imported here: Node runs this file as it is.
import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;
type ProgramVideoText = {
  /** Phone recordings stand in the middle of the picture, subtitles go beside them. */
  layout?: "phone";
  /** What the visitor should know about this recording besides "test data". */
  note?: Text;
  steps: ({ id: string } & Text)[];
};

export const programVideoTexts: Record<string, ProgramVideoText> = {
  storeflow: {
    steps: [
      { id: "home", ru: "Главная: что требует внимания, выручка, прибыль и сравнение магазинов", uk: "Головна: що потребує уваги, виторг, прибуток і порівняння магазинів", en: "Home: what needs attention, revenue, profit and a comparison of stores" },
      { id: "goods", ru: "Каталог товаров: поиск по артикулу", uk: "Каталог товарів: пошук за артикулом", en: "Product catalog: search by SKU" },
      { id: "sale", ru: "Новая продажа: магазин, товар, количество — сумма считается сама", uk: "Новий продаж: магазин, товар, кількість — сума рахується сама", en: "A new sale: store, product, quantity — the total is calculated for you" },
      { id: "stock", ru: "Остатки по каждому магазину", uk: "Залишки по кожному магазину", en: "Stock in every store" },
      { id: "analytics", ru: "Аналитика: ABC/XYZ и оборачиваемость запасов", uk: "Аналітика: ABC/XYZ та оборотність запасів", en: "Analytics: ABC/XYZ and stock turnover" },
    ],
  },
  pulsedesk: {
    note: {
      ru: "Сбой вызван кнопкой демонстрационного профиля программы.",
      uk: "Збій викликано кнопкою демонстраційного профілю програми.",
      en: "The failure is triggered with a button of the program's demo profile.",
    },
    steps: [
      { id: "overview", ru: "Все проверки сайтов и API в одном окне", uk: "Усі перевірки сайтів та API в одному вікні", en: "All website and API checks in one window" },
      { id: "failure", ru: "Сайт перестаёт отвечать — открывается инцидент", uk: "Сайт перестає відповідати — відкривається інцидент", en: "A site stops responding — an incident is opened" },
      { id: "incident", ru: "Инцидент берут в работу и оставляют заметку", uk: "Інцидент беруть у роботу й залишають нотатку", en: "The incident is taken on and a note is added" },
      { id: "recovery", ru: "Сайт снова отвечает — инцидент закрывается", uk: "Сайт знову відповідає — інцидент закривається", en: "The site responds again — the incident is closed" },
      { id: "history", ru: "История измерений: доступность и время отклика", uk: "Історія вимірювань: доступність і час відгуку", en: "Measurement history: availability and response time" },
      { id: "report", ru: "Отчёт за 7 дней со сбоем и заметкой", uk: "Звіт за 7 днів зі збоєм і нотаткою", en: "A 7-day report with the failure and the note" },
    ],
  },
  perestanovshchik: {
    steps: [
      { id: "open", ru: "Открыты две книги Excel: остатки двух магазинов", uk: "Відкрито дві книги Excel: залишки двох магазинів", en: "Two Excel workbooks are open: the stock of two stores" },
      { id: "columns", ru: "Команда обычными словами переставляет столбец, «Отменить» возвращает его", uk: "Команда звичайними словами переставляє стовпець, «Скасувати» повертає його", en: "A command in plain words moves a column, Undo puts it back" },
      { id: "compare", ru: "Сверка двух магазинов по артикулу: где значения расходятся", uk: "Звірка двох магазинів за артикулом: де значення розходяться", en: "Comparing the two stores by SKU: where the values differ" },
      { id: "move", ru: "«Перекинь по 5 штук каждого товара»: списано в одной книге, добавлено в другой", uk: "«Перекинь по 5 штук кожного товару»: списано в одній книзі, додано в іншій", en: "“Move 5 of each item”: taken from one workbook, added to the other" },
      { id: "undo", ru: "Одна отмена возвращает обе книги", uk: "Одне скасування повертає обидві книги", en: "A single undo restores both workbooks" },
    ],
  },
  "ai-agent-artik": {
    note: {
      ru: "Показаны команды, которые считает код агента, без обращения к нейросети.",
      uk: "Показано команди, які рахує код агента, без звернення до нейромережі.",
      en: "The commands shown are calculated by the agent's own code, without a language model.",
    },
    steps: [
      { id: "start", ru: "Веб-версия агента: таблицы и задачи в одном диалоге", uk: "Вебверсія агента: таблиці й задачі в одному діалозі", en: "The agent's web version: spreadsheets and tasks in one chat" },
      { id: "upload", ru: "Загружаем таблицу остатков трёх магазинов", uk: "Завантажуємо таблицю залишків трьох магазинів", en: "Uploading a stock table for three stores" },
      { id: "preview", ru: "Команда /excel показывает строки файла", uk: "Команда /excel показує рядки файлу", en: "The /excel command shows rows of the file" },
      { id: "transfer", ru: "Расчёт переноса из Т1 в Т2 с резервом — готовый Excel-файл", uk: "Розрахунок перенесення з Т1 до Т2 з резервом — готовий Excel-файл", en: "A transfer from T1 to T2 with a reserve — a ready Excel file" },
      { id: "catalog", ru: "Каталог функций с поиском и примерами", uk: "Каталог функцій із пошуком і прикладами", en: "A catalog of functions with search and examples" },
    ],
  },
  "ai-bot": {
    note: {
      ru: "Ответы и кнопки — настоящего бота; окно чата нарисовано для записи, это не Telegram. Показаны функции без нейросети.",
      uk: "Відповіді й кнопки — справжнього бота; вікно чату намальоване для запису, це не Telegram. Показано функції без нейромережі.",
      en: "The answers and buttons come from the real bot; the chat window was drawn for the recording, it is not Telegram. Only functions without a language model are shown.",
    },
    steps: [
      { id: "start", ru: "Бот здоровается и показывает кнопки", uk: "Бот вітається й показує кнопки", en: "The bot says hello and shows its buttons" },
      { id: "spark", ru: "Искра без AI: тема, условия, вопросы и первый шаг", uk: "Іскра без AI: тема, умови, запитання й перший крок", en: "A spark without AI: a topic, conditions, questions and a first step" },
      { id: "reroll", ru: "Кнопка 🔁 меняет одно условие, остальное сохраняется", uk: "Кнопка 🔁 змінює одну умову, решта зберігається", en: "The 🔁 button changes one condition and keeps the rest" },
      { id: "modes", ru: "Режимы искры и уровни хаоса", uk: "Режими іскри та рівні хаосу", en: "Spark modes and levels of chaos" },
      { id: "daily", ru: "Ежедневная искра в выбранное время", uk: "Щоденна іскра у вибраний час", en: "A daily spark at the time you choose" },
      { id: "site", ru: "Те же искры на веб-странице бота", uk: "Ті самі іскри на вебсторінці бота", en: "The same sparks on the bot's web page" },
    ],
  },
  ringshift: {
    layout: "phone",
    note: {
      ru: "Записано на эмуляторе Android, входящий звонок имитирован.",
      uk: "Записано на емуляторі Android, вхідний дзвінок імітовано.",
      en: "Recorded on an Android emulator; the incoming call is simulated.",
    },
    steps: [
      { id: "start", ru: "Ротация выключена, список мелодий пуст", uk: "Ротацію вимкнено, список мелодій порожній", en: "Rotation is off and the list of ringtones is empty" },
      { id: "add", ru: "Добавляем свои аудиофайлы", uk: "Додаємо власні аудіофайли", en: "Adding your own audio files" },
      { id: "enable", ru: "Включаем ротацию: видно текущую и следующую мелодию", uk: "Вмикаємо ротацію: видно поточну й наступну мелодію", en: "Rotation is on: the current and the next ringtone are shown" },
      { id: "switch", ru: "Мелодию можно сменить вручную", uk: "Мелодію можна змінити вручну", en: "The ringtone can be changed by hand" },
      { id: "call", ru: "Принимаем звонок — после него мелодия меняется сама", uk: "Приймаємо дзвінок — після нього мелодія змінюється сама", en: "Answering a call — after it the ringtone changes by itself" },
      { id: "queue", ru: "Очередь мелодий и настройки ротации", uk: "Черга мелодій і налаштування ротації", en: "The ringtone queue and the rotation settings" },
    ],
  },
  rehearsal: {
    layout: "phone",
    note: {
      ru: "Записано на эмуляторе Android. Показан встроенный диалог, который работает без сети и нейросети.",
      uk: "Записано на емуляторі Android. Показано вбудований діалог, який працює без мережі та нейромережі.",
      en: "Recorded on an Android emulator. The built-in dialogue shown works without a network or a language model.",
    },
    steps: [
      { id: "home", ru: "Репетиция трудного разговора на телефоне", uk: "Репетиція складної розмови на телефоні", en: "Rehearsing a difficult conversation on the phone" },
      { id: "talk", ru: "Знакомый просит об услуге — выбираем, как отказать", uk: "Знайомий просить про послугу — обираємо, як відмовити", en: "An acquaintance asks for a favour — choosing how to refuse" },
      { id: "review", ru: "Разбор разговора после завершения", uk: "Розбір розмови після завершення", en: "A review of the conversation once it is over" },
      { id: "scenarios", ru: "Каталог сценариев по темам", uk: "Каталог сценаріїв за темами", en: "A catalog of scenarios by topic" },
      { id: "progress", ru: "Прогресс по проведённым репетициям", uk: "Прогрес за проведеними репетиціями", en: "Progress over the rehearsals you have done" },
    ],
  },
  promptforge: {
    layout: "phone",
    note: {
      ru: "Записано на эмуляторе Android в режиме «Без AI»: промпт собирает само приложение.",
      uk: "Записано на емуляторі Android у режимі «Без AI»: промпт складає сам застосунок.",
      en: "Recorded on an Android emulator in the “no AI” mode: the app builds the prompt by itself.",
    },
    steps: [
      { id: "tools", ru: "Инструменты для подготовки промптов", uk: "Інструменти для підготовки промптів", en: "Tools for preparing prompts" },
      { id: "idea", ru: "«Программа с нуля»: форма, заполненная примером", uk: "«Програма з нуля»: форма, заповнена прикладом", en: "“A program from scratch”: a form filled with an example" },
      { id: "level", ru: "Выбираем уровень готовности программы", uk: "Обираємо рівень готовності програми", en: "Choosing how finished the program should be" },
      { id: "result", ru: "Готовый подробный промпт", uk: "Готовий докладний промпт", en: "The finished, detailed prompt" },
      { id: "check", ru: "Проверка промпта без AI: оценка и замечания", uk: "Перевірка промпту без AI: оцінка й зауваження", en: "Checking the prompt without AI: a score and remarks" },
      { id: "library", ru: "Сохраняем промпт — он появился в библиотеке", uk: "Зберігаємо промпт — він з’явився в бібліотеці", en: "Saving the prompt — it is now in the library" },
    ],
  },
  orfexa: {
    note: {
      ru: "Форма только заполняется, заявка не отправляется.",
      uk: "Форма лише заповнюється, заявка не надсилається.",
      en: "The form is only filled in, no request is sent.",
    },
    steps: [
      { id: "home", ru: "Главная страница и избранные проекты", uk: "Головна сторінка й вибрані проєкти", en: "The home page and featured projects" },
      { id: "search", ru: "Поиск по сайту с клавиатуры: Ctrl+K", uk: "Пошук сайтом із клавіатури: Ctrl+K", en: "Site search from the keyboard: Ctrl+K" },
      { id: "programs", ru: "Каталог программ, собранный из GitHub", uk: "Каталог програм, зібраний із GitHub", en: "The program catalog built from GitHub" },
      { id: "languages", ru: "Три языка: русский, украинский, английский", uk: "Три мови: російська, українська, англійська", en: "Three languages: Russian, Ukrainian, English" },
      { id: "brief", ru: "Форма заявки с описанием задачи", uk: "Форма заявки з описом задачі", en: "The order form with a task description" },
      { id: "resume", ru: "Резюме", uk: "Резюме", en: "The resume" },
    ],
  },
  lumora: {
    note: {
      ru: "Учебный проект: бренд, товары и цены вымышлены.",
      uk: "Навчальний проєкт: бренд, товари й ціни вигадані.",
      en: "A training project: the brand, products and prices are invented.",
    },
    steps: [
      { id: "home", ru: "Витрина магазина и категории", uk: "Вітрина магазину й категорії", en: "The storefront and its categories" },
      { id: "catalog", ru: "Страница категории", uk: "Сторінка категорії", en: "A category page" },
      { id: "filters", ru: "Каталог: поиск и фильтры", uk: "Каталог: пошук і фільтри", en: "The catalog: search and filters" },
      { id: "product", ru: "Карточка товара: галерея, описание, похожие товары", uk: "Картка товару: галерея, опис, схожі товари", en: "A product page: gallery, description, similar products" },
    ],
  },
};
