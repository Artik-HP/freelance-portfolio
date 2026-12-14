import type { Locale } from "@/i18n/config";
import type { ShopCategorySlug } from "@/content/shop";

// Interface texts of the Lumora demo shop (/shop/*) in three languages, plus the
// brand and category texts. Product texts are in shop-catalog-i18n.ts, kept apart
// so that client components which only need these labels don't ship the catalogue.

export interface ShopCategoryText {
  title: string;
  shortTitle: string;
  description: string;
}

const categoriesUk: Record<ShopCategorySlug, ShopCategoryText> = {
  "face-care": {
    title: "Догляд за обличчям",
    shortTitle: "Обличчя",
    description: "Очищення, зволоження й точковий догляд — креми, сироватки й тонери для різних типів шкіри.",
  },
  "body-care": {
    title: "Догляд за тілом",
    shortTitle: "Тіло",
    description: "Креми, скраби й лосьйони для тіла та рук — від легкого молочка до щільної поживної олії.",
  },
  hair: {
    title: "Волосся",
    shortTitle: "Волосся",
    description: "Шампуні, маски й термозахист — базовий догляд і відновлення для різної структури волосся.",
  },
  makeup: {
    title: "Макіяж",
    shortTitle: "Макіяж",
    description: "Тон, губи й очі — декоративна косметика для щоденного й вечірнього образу.",
  },
  fragrance: {
    title: "Парфумерія",
    shortTitle: "Парфуми",
    description: "Туалетна вода, парфуми й аромати для дому — від легкого цитрусу до щільного східного шлейфу.",
  },
  gifts: {
    title: "Набори й подарунки",
    shortTitle: "Набори",
    description: "Готові комплекти в міні-форматі — спробувати кілька засобів або зібрати подарунок.",
  },
};

const categoriesEn: Record<ShopCategorySlug, ShopCategoryText> = {
  "face-care": {
    title: "Face care",
    shortTitle: "Face",
    description: "Cleansing, moisturising and targeted care — creams, serums and toners for different skin types.",
  },
  "body-care": {
    title: "Body care",
    shortTitle: "Body",
    description: "Body and hand creams, scrubs and lotions — from a light milk to a rich nourishing oil.",
  },
  hair: {
    title: "Hair",
    shortTitle: "Hair",
    description: "Shampoos, masks and heat protection — basic care and repair for different hair types.",
  },
  makeup: {
    title: "Make-up",
    shortTitle: "Make-up",
    description: "Complexion, lips and eyes — decorative cosmetics for everyday and evening looks.",
  },
  fragrance: {
    title: "Fragrance",
    shortTitle: "Fragrance",
    description: "Eau de toilette, perfume and home scents — from a light citrus to a dense oriental trail.",
  },
  gifts: {
    title: "Sets & gifts",
    shortTitle: "Sets",
    description: "Ready-made mini sets — to try several products or put together a gift.",
  },
};

export const shopCategoryText: Partial<Record<Locale, Record<ShopCategorySlug, ShopCategoryText>>> = {
  uk: categoriesUk,
  en: categoriesEn,
};

export interface ShopBrandText {
  tagline: string;
  lede: string;
  story: string;
  disclaimer: string;
}

export const shopBrandText: Partial<Record<Locale, ShopBrandText>> = {
  uk: {
    tagline: "Догляд, вигаданий для вітрини",
    lede:
      "Вигаданий бренд косметики й навчальний інтернет-магазин довкола нього: каталог, картки з галереєю, пошук і фільтри — так, як це влаштовано в справжньому e-commerce.",
    story:
      "Lumora — вигаданий бренд косметики, зібраний спеціально для цього розділу портфоліо. Назви, формули й «ефекти» нижче не проходили жодних випробувань, бо фізично не існують: це навчальний інтернет-магазин, який показує, як влаштовано каталог, картку товару й навігацію в реальному e-commerce.",
    disclaimer:
      "Демонстраційний проєкт: бренд, товари, ціни й об’єми вигадані. Каталог не приймає замовлень і не обробляє оплату.",
  },
  en: {
    tagline: "Skincare invented for the shop window",
    lede:
      "A fictional cosmetics brand and a learning online shop around it: a catalogue, product cards with a gallery, search and filters — the way it is done in real e-commerce.",
    story:
      "Lumora is a fictional cosmetics brand put together specially for this section of the portfolio. The names, formulas and “effects” below have never been tested, because they do not physically exist: this is a learning online shop that shows how a catalogue, a product page and navigation work in real e-commerce.",
    disclaimer:
      "A demo project: the brand, products, prices and sizes are invented. The catalogue takes no orders and processes no payments.",
  },
};

const ru = {
  shop: "Магазин",
  demoBadge: "Демонстрационный проект",
  breadcrumb: "Хлебные крошки",
  allCatalog: "Весь каталог ↗",
  badges: { bestseller: "Бестселлер", new: "Новинка" },
  badgeFilters: { bestseller: "Бестселлеры", new: "Новинки" },
  count: (n: number) => `${n} ${plural(n, ["товар", "товара", "товаров"])}`,
  images: {
    hero: {
      alt: "Три подиума с продуктами Lumora на фоне арки: лосьон для рук, духи «Полночный янтарь» и маска для волос",
      label: "Витрина",
    },
    categoryAlt: (title: string) => `${title}: продукты Lumora на подиуме`,
    views: {
      general: ["Общий вид", "общий вид"],
      closeUp: ["Крупный план", "крупный план"],
      top: ["Сверху", "вид сверху"],
      box: ["С коробкой", "рядом с картонной коробкой"],
    } as Record<"general" | "closeUp" | "top" | "box", [string, string]>,
    productAlt: (name: string, view: string) => `${name} — ${view} (3D-иллюстрация)`,
  },
  nav: { label: "Навигация магазина", catalog: "Каталог", about: "О магазине" },
  home: {
    metaTitle: "Магазин (демо)",
    metaDescription:
      "Демонстрационный интернет-магазин косметики Lumora — учебный проект для портфолио: каталог, карточки с галереей, поиск и фильтры. Вымышленный бренд, реальных продаж и оплаты нет.",
    ogTitle: "Lumora — демо-магазин косметики",
    openCatalog: "Смотреть каталог ↗",
    about: "О магазине",
    factsLabel: "Состав демо-каталога",
    facts: (products: number, categories: number, pictures: number) => [
      [products, plural(products, ["товар", "товара", "товаров"])],
      [categories, plural(categories, ["категория", "категории", "категорий"])],
      [pictures, plural(pictures, ["картинка товаров", "картинки товаров", "картинок товаров"])],
    ] as [number, string][],
    categoriesEyebrow: "КАТЕГОРИИ",
    categoriesTitle: "Что в каталоге",
    bestEyebrow: "БЕСТСЕЛЛЕРЫ",
    bestTitle: "Популярное в демо-каталоге",
    allProducts: (n: number) => `Все ${n} товаров ↗`,
    newEyebrow: "НОВИНКИ",
    newTitle: "Недавно «появились» на витрине",
    insideEyebrow: "ЧТО ВНУТРИ ДЕМО",
    insideTitle: "Как устроен этот магазин",
    inside: [
      {
        title: "Каталог из одного файла",
        parts: ["30 товаров и 6 категорий описаны в ", "src/content/shop.ts", ". Все 39 страниц раздела на каждом из трёх языков собираются из него через ", "generateStaticParams", " — без ручной вёрстки каждой карточки."],
      },
      {
        title: "Картинки — 3D-рендеры, сделанные кодом",
        parts: ["Упаковка, стекло, жидкость и свет собраны в three.js и отрисованы скриптом ", "scripts/shop-art", ". Никаких стоковых фото и нейросетей: товаров не существует, и фото чужой косметики выдавало бы её за продукцию Lumora. Надписи на упаковках — на русском, во всех версиях сайта."],
      },
      {
        title: "Поиск и фильтры без перезагрузки",
        parts: ["В каталоге поиск по названию и составу, фильтр по категории и бейджу и сортировка работают на клиенте, а второй ракурс карточки подгружается только при наведении."],
      },
    ],
    note: "Нужен рабочий магазин — с корзиной, оплатой и админкой?",
    noteLink: "Это можно обсудить",
  },
  about: {
    metaTitle: "О магазине",
    metaDescription: "Что такое демо-магазин Lumora, зачем он в портфолио, как сделаны его картинки и что здесь по-настоящему не работает.",
    title: "О магазине",
    purpose: (products: number, categories: number) =>
      [
        "Задача раздела — показать, как устроен реальный интернет-магазин на Next.js: каталог с поиском и фильтрами, страницы категорий и товаров, сгенерированные из одного файла данных, а не написанные вручную по отдельности (см. ",
        "src/content/shop.ts",
        " и ",
        "generateStaticParams",
        ` в страницах категорий и товаров). Сейчас в нём ${products} товаров в ${categories} категориях — вместе с витриной, каталогом и этой страницей это 39 статических страниц на каждый язык.`,
      ] as string[],
    imagesTitle: "Откуда картинки",
    images1: [
      "Это не фотографии и не результат нейросети. Каждая упаковка собрана кодом: профили вращения для баночек, флаконов и тюбиков, стекло с преломлением, жидкость, золотые колпачки, подписи на этикетках. Свет и тени считаются как в настоящей студии — картинка усредняется из десятков кадров с чуть смещённым источником света и объективом, отсюда мягкие тени и размытый фон. Всё это лежит в ",
      "scripts/shop-art",
      " и пересобирается командой ",
      "npm run shop-art",
      ".",
    ],
    images2: [
      "У каждого товара три кадра: общий вид, крупный план и рядом с коробкой (у наборов — сверху). Фон страниц магазина тоже нарисован кодом, а не взят из стока; откуда что взято на всём сайте — в ",
      "public/SOURCES.md",
      ".",
    ],
    notWorkingTitle: "Что здесь по-настоящему не работает",
    notWorking:
      "На сайте нет корзины, оформления заказа и приёма оплаты — это сознательное ограничение, не недоделка: раздел показывает каталог, а не процесс покупки. Если вам нужен именно рабочий интернет-магазин с оплатой, это можно обсудить в",
    contacts: "контактах",
  },
  catalog: {
    metaTitle: "Каталог",
    metaDescription: "Все товары демо-магазина Lumora на одной странице: поиск, фильтр по категории и бейджу, сортировка.",
    eyebrow: "ВЕСЬ АССОРТИМЕНТ",
    title: "Каталог",
    lead: (n: number) =>
      `${n} товаров вымышленного бренда: ищите по названию или составу, фильтруйте по категории и сортируйте как в настоящем магазине.`,
    listHeading: "Поиск и список товаров",
    searchLabel: "Поиск по каталогу",
    searchPlaceholder: "Поиск: крем, аромат, объём…",
    sortLabel: "Сортировка товаров",
    sorts: {
      default: "По умолчанию",
      popular: "Сначала популярные",
      "price-asc": "Сначала дешевле",
      "price-desc": "Сначала дороже",
      name: "По названию",
    },
    categoryFilter: "Фильтр по категории",
    allCategories: "Все категории",
    total: (n: number) => `Всего товаров: ${n}`,
    found: (shown: number, total: number) => `Найдено: ${shown} из ${total}`,
    reset: "Сбросить",
    emptyTitle: "Ничего не найдено",
    emptyText: "В демо-каталоге нет товаров по такому запросу. Попробуйте другое слово или сбросьте фильтры.",
    resetFilters: "Сбросить фильтры",
  },
  category: {
    eyebrow: "КАТЕГОРИЯ",
    count: (n: number) => `${n} ${plural(n, ["товар", "товара", "товаров"])} в категории`,
    productsOf: (title: string) => `Товары категории «${title}»`,
    others: "Другие категории",
    moreEyebrow: "ЕЩЁ В КАТАЛОГЕ",
  },
  product: {
    ogTitle: (name: string) => `${name} — Lumora (демо)`,
    discuss: "Нужен такой магазин? Обсудить ↗",
    usage: "Как применять",
    whatTitle: "Что это за товар",
    what:
      "Страница демонстрационного магазина вымышленного бренда: название, цена, объём, описание и способ применения придуманы для витрины, а картинки — 3D-иллюстрации, созданные кодом. Физического товара не существует.",
    disclaimer: "Демо-товар: цена и объём условные, корзины и оформления заказа нет.",
    relatedEyebrow: "ПОДБОРКА",
    relatedTitle: "Похожие товары",
    copy: "Скопировать ссылку",
    copied: "Ссылка скопирована",
    copyFailed: "Не удалось скопировать",
    galleryLabel: "Другие ракурсы товара",
    show: (label: string) => `Показать: ${label}`,
  },
};

export type ShopCopy = typeof ru;

function plural(n: number, forms: [string, string, string]): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return forms[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
  return forms[2];
}

const uk: ShopCopy = {
  shop: "Магазин",
  demoBadge: "Демонстраційний проєкт",
  breadcrumb: "Хлібні крихти",
  allCatalog: "Увесь каталог ↗",
  badges: { bestseller: "Бестселер", new: "Новинка" },
  badgeFilters: { bestseller: "Бестселери", new: "Новинки" },
  count: (n) => `${n} ${plural(n, ["товар", "товари", "товарів"])}`,
  images: {
    hero: {
      alt: "Три подіуми з продуктами Lumora на тлі арки: лосьйон для рук, парфуми «Опівнічний бурштин» і маска для волосся",
      label: "Вітрина",
    },
    categoryAlt: (title) => `${title}: продукти Lumora на подіумі`,
    views: {
      general: ["Загальний вигляд", "загальний вигляд"],
      closeUp: ["Великий план", "великий план"],
      top: ["Згори", "вигляд згори"],
      box: ["З коробкою", "поруч із картонною коробкою"],
    },
    productAlt: (name, view) => `${name} — ${view} (3D-ілюстрація)`,
  },
  nav: { label: "Навігація магазину", catalog: "Каталог", about: "Про магазин" },
  home: {
    metaTitle: "Магазин (демо)",
    metaDescription:
      "Демонстраційний інтернет-магазин косметики Lumora — навчальний проєкт для портфоліо: каталог, картки з галереєю, пошук і фільтри. Вигаданий бренд, реальних продажів і оплати немає.",
    ogTitle: "Lumora — демо-магазин косметики",
    openCatalog: "Переглянути каталог ↗",
    about: "Про магазин",
    factsLabel: "Склад демо-каталогу",
    facts: (products, categories, pictures) => [
      [products, plural(products, ["товар", "товари", "товарів"])],
      [categories, plural(categories, ["категорія", "категорії", "категорій"])],
      [pictures, plural(pictures, ["зображення товарів", "зображення товарів", "зображень товарів"])],
    ],
    categoriesEyebrow: "КАТЕГОРІЇ",
    categoriesTitle: "Що в каталозі",
    bestEyebrow: "БЕСТСЕЛЕРИ",
    bestTitle: "Популярне в демо-каталозі",
    allProducts: (n) => `Усі ${n} товарів ↗`,
    newEyebrow: "НОВИНКИ",
    newTitle: "Нещодавно «з’явилися» на вітрині",
    insideEyebrow: "ЩО ВСЕРЕДИНІ ДЕМО",
    insideTitle: "Як влаштовано цей магазин",
    inside: [
      {
        title: "Каталог з одного файлу",
        parts: ["30 товарів і 6 категорій описано в ", "src/content/shop.ts", ". Усі 39 сторінок розділу кожною з трьох мов збираються з нього через ", "generateStaticParams", " — без ручної верстки кожної картки."],
      },
      {
        title: "Зображення — 3D-рендери, зроблені кодом",
        parts: ["Упаковку, скло, рідину й світло зібрано в three.js і відмальовано скриптом ", "scripts/shop-art", ". Жодних стокових фото й нейромереж: товарів не існує, а фото чужої косметики видавало б її за продукцію Lumora. Написи на упаковках — російською, в усіх версіях сайту."],
      },
      {
        title: "Пошук і фільтри без перезавантаження",
        parts: ["У каталозі пошук за назвою й складом, фільтр за категорією й бейджем і сортування працюють на клієнті, а другий ракурс картки підвантажується лише під час наведення."],
      },
    ],
    note: "Потрібен робочий магазин — з кошиком, оплатою й адмінкою?",
    noteLink: "Це можна обговорити",
  },
  about: {
    metaTitle: "Про магазин",
    metaDescription: "Що таке демо-магазин Lumora, навіщо він у портфоліо, як зроблено його зображення і що тут насправді не працює.",
    title: "Про магазин",
    purpose: (products, categories) => [
      "Завдання розділу — показати, як влаштовано реальний інтернет-магазин на Next.js: каталог із пошуком і фільтрами, сторінки категорій і товарів, згенеровані з одного файлу даних, а не написані вручну окремо (див. ",
      "src/content/shop.ts",
      " і ",
      "generateStaticParams",
      ` на сторінках категорій і товарів). Зараз у ньому ${products} товарів у ${categories} категоріях — разом із вітриною, каталогом і цією сторінкою це 39 статичних сторінок для кожної мови.`,
    ],
    imagesTitle: "Звідки зображення",
    images1: [
      "Це не фотографії й не результат нейромережі. Кожну упаковку зібрано кодом: профілі обертання для баночок, флаконів і тюбиків, скло із заломленням, рідина, золоті ковпачки, підписи на етикетках. Світло й тіні рахуються як у справжній студії — зображення усереднюється з десятків кадрів із трохи зміщеним джерелом світла й об’єктивом, звідси м’які тіні й розмитий фон. Усе це лежить у ",
      "scripts/shop-art",
      " і перезбирається командою ",
      "npm run shop-art",
      ".",
    ],
    images2: [
      "У кожного товару три кадри: загальний вигляд, великий план і поруч із коробкою (у наборів — згори). Тло сторінок магазину теж намальоване кодом, а не взяте зі стоку; звідки що взято на всьому сайті — у ",
      "public/SOURCES.md",
      ".",
    ],
    notWorkingTitle: "Що тут насправді не працює",
    notWorking:
      "На сайті немає кошика, оформлення замовлення й приймання оплати — це свідоме обмеження, а не недоробка: розділ показує каталог, а не процес купівлі. Якщо вам потрібен саме робочий інтернет-магазин з оплатою, це можна обговорити в",
    contacts: "контактах",
  },
  catalog: {
    metaTitle: "Каталог",
    metaDescription: "Усі товари демо-магазину Lumora на одній сторінці: пошук, фільтр за категорією й бейджем, сортування.",
    eyebrow: "УВЕСЬ АСОРТИМЕНТ",
    title: "Каталог",
    lead: (n) =>
      `${n} товарів вигаданого бренду: шукайте за назвою або складом, фільтруйте за категорією й сортуйте, як у справжньому магазині.`,
    listHeading: "Пошук і список товарів",
    searchLabel: "Пошук по каталогу",
    searchPlaceholder: "Пошук: крем, аромат, об’єм…",
    sortLabel: "Сортування товарів",
    sorts: {
      default: "За замовчуванням",
      popular: "Спершу популярні",
      "price-asc": "Спершу дешевші",
      "price-desc": "Спершу дорожчі",
      name: "За назвою",
    },
    categoryFilter: "Фільтр за категорією",
    allCategories: "Усі категорії",
    total: (n) => `Усього товарів: ${n}`,
    found: (shown, total) => `Знайдено: ${shown} з ${total}`,
    reset: "Скинути",
    emptyTitle: "Нічого не знайдено",
    emptyText: "У демо-каталозі немає товарів за таким запитом. Спробуйте інше слово або скиньте фільтри.",
    resetFilters: "Скинути фільтри",
  },
  category: {
    eyebrow: "КАТЕГОРІЯ",
    count: (n) => `${n} ${plural(n, ["товар", "товари", "товарів"])} у категорії`,
    productsOf: (title) => `Товари категорії «${title}»`,
    others: "Інші категорії",
    moreEyebrow: "ЩЕ В КАТАЛОЗІ",
  },
  product: {
    ogTitle: (name) => `${name} — Lumora (демо)`,
    discuss: "Потрібен такий магазин? Обговорити ↗",
    usage: "Як застосовувати",
    whatTitle: "Що це за товар",
    what:
      "Сторінка демонстраційного магазину вигаданого бренду: назву, ціну, об’єм, опис і спосіб застосування вигадано для вітрини, а зображення — 3D-ілюстрації, створені кодом. Фізичного товару не існує.",
    disclaimer: "Демо-товар: ціна й об’єм умовні, кошика й оформлення замовлення немає.",
    relatedEyebrow: "ДОБІРКА",
    relatedTitle: "Схожі товари",
    copy: "Скопіювати посилання",
    copied: "Посилання скопійовано",
    copyFailed: "Не вдалося скопіювати",
    galleryLabel: "Інші ракурси товару",
    show: (label) => `Показати: ${label}`,
  },
};

const en: ShopCopy = {
  shop: "Shop",
  demoBadge: "Demo project",
  breadcrumb: "Breadcrumbs",
  allCatalog: "Whole catalogue ↗",
  badges: { bestseller: "Bestseller", new: "New" },
  badgeFilters: { bestseller: "Bestsellers", new: "New in" },
  count: (n) => `${n} ${n === 1 ? "product" : "products"}`,
  images: {
    hero: {
      alt: "Three podiums with Lumora products in front of an arch: a hand lotion, the “Midnight Amber” perfume and a hair mask",
      label: "Shop window",
    },
    categoryAlt: (title) => `${title}: Lumora products on a podium`,
    views: {
      general: ["Overview", "overview"],
      closeUp: ["Close-up", "close-up"],
      top: ["From above", "view from above"],
      box: ["With the box", "next to a cardboard box"],
    },
    productAlt: (name, view) => `${name} — ${view} (3D illustration)`,
  },
  nav: { label: "Shop navigation", catalog: "Catalogue", about: "About the shop" },
  home: {
    metaTitle: "Shop (demo)",
    metaDescription:
      "Lumora, a demo cosmetics online shop — a learning project for the portfolio: a catalogue, product cards with a gallery, search and filters. A fictional brand; no real sales or payments.",
    ogTitle: "Lumora — a demo cosmetics shop",
    openCatalog: "Browse the catalogue ↗",
    about: "About the shop",
    factsLabel: "What the demo catalogue holds",
    facts: (products, categories, pictures) => [
      [products, products === 1 ? "product" : "products"],
      [categories, categories === 1 ? "category" : "categories"],
      [pictures, pictures === 1 ? "product picture" : "product pictures"],
    ],
    categoriesEyebrow: "CATEGORIES",
    categoriesTitle: "What’s in the catalogue",
    bestEyebrow: "BESTSELLERS",
    bestTitle: "Popular in the demo catalogue",
    allProducts: (n) => `All ${n} products ↗`,
    newEyebrow: "NEW IN",
    newTitle: "Recently “arrived” in the window",
    insideEyebrow: "INSIDE THE DEMO",
    insideTitle: "How this shop is built",
    inside: [
      {
        title: "A catalogue from one file",
        parts: ["30 products and 6 categories are described in ", "src/content/shop.ts", ". All 39 pages of the section, in each of the three languages, are built from it with ", "generateStaticParams", " — no hand-made markup for each card."],
      },
      {
        title: "The pictures are 3D renders made by code",
        parts: ["Packaging, glass, liquid and light are put together in three.js and rendered by the ", "scripts/shop-art", " script. No stock photos and no neural networks: the products don’t exist, and photos of someone else’s cosmetics would pass them off as Lumora’s. The labels on the packaging are in Russian in every version of the site."],
      },
      {
        title: "Search and filters without reloading",
        parts: ["In the catalogue, search by name and ingredients, the category and badge filters and sorting all run in the browser, and a card’s second view loads only on hover."],
      },
    ],
    note: "Need a working shop — with a cart, payments and an admin panel?",
    noteLink: "Let’s talk about it",
  },
  about: {
    metaTitle: "About the shop",
    metaDescription: "What the Lumora demo shop is, why it is in the portfolio, how its pictures are made and what really doesn’t work here.",
    title: "About the shop",
    purpose: (products, categories) => [
      "The goal of this section is to show how a real Next.js online shop is built: a catalogue with search and filters, category and product pages generated from one data file instead of being written by hand one by one (see ",
      "src/content/shop.ts",
      " and ",
      "generateStaticParams",
      ` in the category and product pages). It now holds ${products} products in ${categories} categories — together with the shop window, the catalogue and this page, that makes 39 static pages per language.`,
    ],
    imagesTitle: "Where the pictures come from",
    images1: [
      "These are not photographs and not neural-network output. Every package is built by code: lathe profiles for jars, bottles and tubes, refracting glass, liquid, golden caps, label text. Light and shadows are computed as in a real studio — the picture is averaged from dozens of frames with a slightly shifted light and lens, hence the soft shadows and blurred background. It all lives in ",
      "scripts/shop-art",
      " and is rebuilt with ",
      "npm run shop-art",
      ".",
    ],
    images2: [
      "Every product has three shots: an overview, a close-up and one next to a box (from above for sets). The shop pages’ background is drawn by code too, not taken from a stock site; where everything on the site comes from is listed in ",
      "public/SOURCES.md",
      ".",
    ],
    notWorkingTitle: "What really doesn’t work here",
    notWorking:
      "The site has no cart, no checkout and takes no payments — a deliberate limit, not an unfinished part: the section shows a catalogue, not a purchase. If what you need is a working online shop with payments, we can discuss it via the",
    contacts: "contacts",
  },
  catalog: {
    metaTitle: "Catalogue",
    metaDescription: "All products of the Lumora demo shop on one page: search, category and badge filters, sorting.",
    eyebrow: "THE FULL RANGE",
    title: "Catalogue",
    lead: (n) =>
      `${n} products of a fictional brand: search by name or ingredients, filter by category and sort as in a real shop.`,
    listHeading: "Search and product list",
    searchLabel: "Search the catalogue",
    searchPlaceholder: "Search: cream, scent, size…",
    sortLabel: "Sort products",
    sorts: {
      default: "Default",
      popular: "Popular first",
      "price-asc": "Price: low to high",
      "price-desc": "Price: high to low",
      name: "By name",
    },
    categoryFilter: "Filter by category",
    allCategories: "All categories",
    total: (n) => `Products: ${n}`,
    found: (shown, total) => `Found: ${shown} of ${total}`,
    reset: "Reset",
    emptyTitle: "Nothing found",
    emptyText: "The demo catalogue has no products for this search. Try another word or reset the filters.",
    resetFilters: "Reset filters",
  },
  category: {
    eyebrow: "CATEGORY",
    count: (n) => `${n} ${n === 1 ? "product" : "products"} in this category`,
    productsOf: (title) => `Products in “${title}”`,
    others: "Other categories",
    moreEyebrow: "MORE IN THE CATALOGUE",
  },
  product: {
    ogTitle: (name) => `${name} — Lumora (demo)`,
    discuss: "Need a shop like this? Let’s talk ↗",
    usage: "How to use",
    whatTitle: "What this product is",
    what:
      "A page of a demo shop for a fictional brand: the name, price, size, description and directions were invented for the shop window, and the pictures are 3D illustrations made by code. The physical product does not exist.",
    disclaimer: "Demo product: the price and size are notional; there is no cart and no checkout.",
    relatedEyebrow: "YOU MAY ALSO LIKE",
    relatedTitle: "Similar products",
    copy: "Copy link",
    copied: "Link copied",
    copyFailed: "Could not copy",
    galleryLabel: "Other views of the product",
    show: (label) => `Show: ${label}`,
  },
};

export const shopCopy: Record<Locale, ShopCopy> = { ru, uk, en };
