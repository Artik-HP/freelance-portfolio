// Демо-магазин косметики "Lumora" — вымышленный бренд для демонстрации
// каталога интернет-магазина (см. /shop). Не связан с реальными брендами,
// товарами или ценами; цены и объёмы — иллюстративные.

export type ShopCategorySlug =
  | "face-care"
  | "body-care"
  | "hair"
  | "makeup"
  | "fragrance"
  | "gifts";

export interface ShopCategory {
  slug: ShopCategorySlug;
  title: string;
  shortTitle: string;
  /** Hue (0–360) of the category's picture; the page accents are derived from it. */
  hue: number;
  description: string;
}

export interface ShopProduct {
  slug: string;
  name: string;
  category: ShopCategorySlug;
  price: number;
  volume: string;
  /** Hue (0–360) of the product's picture — must match scripts/shop-art/specs.mjs
   *  (the picture generator checks it), so the card's glow matches its image. */
  hue: number;
  badge?: "Новинка" | "Бестселлер";
  shortDescription: string;
  description: string;
  highlights: string[];
  usage: string;
}

/** What a catalogue card and the catalogue search need. The full product also
 *  carries long texts that would only bloat the client bundle. */
export type ShopCardData = Pick<
  ShopProduct,
  "slug" | "name" | "category" | "price" | "volume" | "hue" | "badge" | "shortDescription" | "highlights"
>;

export function toCardData(p: ShopProduct): ShopCardData {
  const { slug, name, category, price, volume, hue, badge, shortDescription, highlights } = p;
  return { slug, name, category, price, volume, hue, badge, shortDescription, highlights };
}

export const shopBrand = {
  name: "Lumora",
  tagline: "Уход, придуманный для витрины",
  lede:
    "Вымышленный бренд косметики и учебный интернет-магазин вокруг него: каталог, карточки с галереей, поиск и фильтры — так, как это устроено в настоящем e-commerce.",
  story:
    "Lumora — вымышленный бренд косметики, собранный специально для этого раздела портфолио. Названия, формулы и «эффекты» ниже не проходили никаких испытаний, потому что не существуют физически: это учебный интернет-магазин, который показывает, как устроен каталог, карточка товара и навигация в реальном e-commerce.",
  disclaimer:
    "Демонстрационный проект: бренд, товары, цены и объёмы вымышленные. Каталог не принимает заказы и не обрабатывает оплату.",
} as const;

export const shopCategories: ShopCategory[] = [
  {
    slug: "face-care",
    title: "Уход за лицом",
    shortTitle: "Лицо",
    hue: 330,
    description:
      "Очищение, увлажнение и точечный уход — кремы, сыворотки и тонеры для разных типов кожи.",
  },
  {
    slug: "body-care",
    title: "Уход за телом",
    shortTitle: "Тело",
    hue: 30,
    description:
      "Кремы, скрабы и лосьоны для тела и рук — от лёгкого молочка до плотного питательного масла.",
  },
  {
    slug: "hair",
    title: "Волосы",
    shortTitle: "Волосы",
    hue: 262,
    description:
      "Шампуни, маски и термозащита — базовый уход и восстановление для разных структур волос.",
  },
  {
    slug: "makeup",
    title: "Макияж",
    shortTitle: "Макияж",
    hue: 14,
    description:
      "Тон, губы и глаза — декоративная косметика для повседневного и вечернего образа.",
  },
  {
    slug: "fragrance",
    title: "Парфюмерия",
    shortTitle: "Парфюм",
    hue: 235,
    description:
      "Туалетная вода, духи и ароматы для дома — от лёгкого цитруса до плотного восточного шлейфа.",
  },
  {
    slug: "gifts",
    title: "Наборы и подарки",
    shortTitle: "Наборы",
    hue: 345,
    description:
      "Готовые комплекты в мини-формате — попробовать несколько средств или собрать подарок.",
  },
];

export const shopProducts: ShopProduct[] = [
  // Уход за лицом
  {
    slug: "face-cream-oblako",
    name: "Увлажняющий крем «Облако»",
    category: "face-care",
    price: 420,
    volume: "50 мл",
    hue: 222,
    badge: "Бестселлер",
    shortDescription: "Лёгкий крем с гиалуроновой кислотой для сухой и обезвоженной кожи.",
    description:
      "Кремовая текстура быстро впитывается и оставляет на коже тонкую «дышащую» плёнку. Формула держится на трёх молекулярных весах гиалуроновой кислоты — так увлажнение работает и на поверхности, и в более глубоких слоях кожи.",
    highlights: ["3 вида гиалуроновой кислоты", "Без отдушек", "Для сухой и обезвоженной кожи"],
    usage:
      "Нанести на очищенную кожу лица и шеи утром и вечером, мягко распределяя массажными движениями.",
  },
  {
    slug: "face-serum-siyanie",
    name: "Сыворотка с витамином C «Сияние»",
    category: "face-care",
    price: 650,
    volume: "30 мл",
    hue: 24,
    badge: "Новинка",
    shortDescription: "Утренняя сыворотка для тусклой кожи и неровного тона.",
    description:
      "Стабилизированный витамин C в сочетании с феруловой кислотой — формула, придуманная так, будто она защищает кожу от внешней среды в течение дня и постепенно выравнивает тон лица.",
    highlights: ["10% витамина C", "Наносится утром под крем", "Флакон с дозатором-пипеткой"],
    usage:
      "Утром нанести 3–4 капли на очищенную кожу, дать впитаться и закрепить кремом; днём — вместе с солнцезащитным средством.",
  },
  {
    slug: "face-gel-chistiy-list",
    name: "Очищающий гель «Чистый лист»",
    category: "face-care",
    price: 310,
    volume: "150 мл",
    hue: 160,
    shortDescription: "Гель для умывания жирной и комбинированной кожи, не стягивает кожу.",
    description:
      "Мягкая гелевая формула снимает макияж и городскую пыль, не нарушая защитный барьер кожи. Задуман без сульфатов — пена не «скрипит», а кожа после умывания не ощущается сухой.",
    highlights: ["Без сульфатов", "pH, комфортный для кожи", "Для жирной и комбинированной кожи"],
    usage:
      "Нанести на влажную кожу, вспенить, помассировать 30 секунд и смыть тёплой водой — утром и вечером.",
  },
  {
    slug: "face-mask-regeneratsiya",
    name: "Ночная маска «Регенерация»",
    category: "face-care",
    price: 590,
    volume: "50 мл",
    hue: 275,
    shortDescription: "Плотная ночная маска с ретинолом для восстановления кожи во сне.",
    description:
      "Текстура-бальзам наносится последним шагом вечернего ухода и работает, пока кожа отдыхает. В формулу заложен низкий процент ретинола — как будто специально подобранный для чувствительной кожи, которая только знакомится с этим компонентом.",
    highlights: ["Низкая концентрация ретинола", "Только вечернее применение", "Плотная текстура-бальзам"],
    usage:
      "Вечером последним шагом ухода нанести тонким слоем, избегая зоны вокруг глаз; утром умыться. Начинать с двух раз в неделю.",
  },
  {
    slug: "face-toner-balans",
    name: "Тонер «Баланс»",
    category: "face-care",
    price: 280,
    volume: "200 мл",
    hue: 188,
    shortDescription: "Тонер без спирта для сужения пор и подготовки кожи к уходу.",
    description:
      "Водно-травяная формула без спирта задумана как второй шаг после умывания: снимает остатки жёсткой воды и визуально выравнивает поверхность кожи перед сывороткой или кремом.",
    highlights: ["Без спирта", "Наносится ватным диском или ладонями", "Подходит для ежедневного использования"],
    usage:
      "После умывания нанести на ватный диск или ладони и промокнуть лицо и шею, затем — сыворотка или крем.",
  },

  // Уход за телом
  {
    slug: "body-butter-shelk",
    name: "Крем-масло для тела «Шёлк»",
    category: "body-care",
    price: 480,
    volume: "200 мл",
    hue: 22,
    badge: "Бестселлер",
    shortDescription: "Плотное крем-масло с маслом ши для очень сухой кожи тела.",
    description:
      "Баттер плавится при контакте с кожей и оставляет плотную защитную плёнку — придуман для холодного сезона и для кожи, которой обычного лосьона не хватает.",
    highlights: ["Масло ши в составе", "Плотная текстура-баттер", "Для очень сухой кожи"],
    usage:
      "После душа нанести на слегка влажную кожу тела, уделяя внимание локтям и коленям.",
  },
  {
    slug: "body-scrub-coffee-ritual",
    name: "Скраб для тела «Кофейный ритуал»",
    category: "body-care",
    price: 350,
    volume: "250 г",
    hue: 22,
    shortDescription: "Скраб с молотым кофе и кокосовым маслом для душа два раза в неделю.",
    description:
      "Крупные кофейные частицы механически отшелушивают кожу, а кокосовое масло в базе смягчает её сразу же, не давая ощущению «стянутости» после скраба.",
    highlights: ["Молотый кофе + кокосовое масло", "2 раза в неделю", "Смывается тёплой водой"],
    usage:
      "Во время душа круговыми движениями нанести на влажную кожу, два раза в неделю; смыть тёплой водой. Не наносить на раздражённую кожу.",
  },
  {
    slug: "hand-lotion-barhat",
    name: "Лосьон для рук «Бархат»",
    category: "body-care",
    price: 190,
    volume: "75 мл",
    hue: 10,
    shortDescription: "Лёгкий лосьон для рук, который не оставляет плёнки на коже.",
    description:
      "Компактный флакон для сумки: лосьон впитывается за несколько секунд, поэтому его придумали как средство, которым можно пользоваться прямо на работе, между задачами.",
    highlights: ["Быстро впитывается", "Компактный флакон", "Без липкой плёнки"],
    usage:
      "Наносить на чистые сухие руки в течение дня по мере необходимости.",
  },
  {
    slug: "shower-gel-sea-breeze",
    name: "Гель для душа «Морской бриз»",
    category: "body-care",
    price: 260,
    volume: "300 мл",
    hue: 205,
    shortDescription: "Освежающий гель для душа с морской солью и лёгким водным ароматом.",
    description:
      "Прозрачный гель с мягкой пеной и водно-цветочным ароматом — задуман как утренний контрастный душ в бутылке: бодрит, но не сушит кожу после длительного использования.",
    highlights: ["Лёгкий водный аромат", "Мягкая пена", "Для ежедневного душа"],
    usage:
      "Нанести на влажную мочалку или ладони, вспенить, распределить по телу и смыть водой.",
  },
  {
    slug: "body-cream-tonus",
    name: "Антицеллюлитный крем «Тонус»",
    category: "body-care",
    price: 540,
    volume: "200 мл",
    hue: 95,
    shortDescription: "Крем с кофеином для массажа проблемных зон тела.",
    description:
      "Текстура крема разогревает кожу при массажных движениях — идея в том, чтобы использовать его 5–7 минут после душа, слегка разминая кожу от щиколоток вверх.",
    highlights: ["Кофеин в составе", "Разогревающий эффект при массаже", "Наносится после душа"],
    usage:
      "После душа наносить на проблемные зоны и массировать 5–7 минут движениями снизу вверх.",
  },

  // Волосы
  {
    slug: "shampoo-obyom",
    name: "Шампунь «Объём»",
    category: "hair",
    price: 340,
    volume: "250 мл",
    hue: 250,
    badge: "Бестселлер",
    shortDescription: "Шампунь для тонких волос без утяжеляющих силиконов.",
    description:
      "Формула без «тяжёлых» силиконов задумана так, чтобы не склеивать волосы у корней — после мытья волосы должны выглядеть более пышными, а не просто чистыми.",
    highlights: ["Без утяжеляющих силиконов", "Для тонких волос", "Наносится на влажные волосы"],
    usage:
      "Нанести на влажные волосы, вспенить, помассировать кожу головы и тщательно смыть; при необходимости повторить.",
  },
  {
    slug: "hair-mask-vosstanovlenie",
    name: "Маска для волос «Восстановление»",
    category: "hair",
    price: 420,
    volume: "200 мл",
    hue: 340,
    shortDescription: "Маска с кератином для повреждённых и окрашенных волос.",
    description:
      "Плотная маска-крем задумана как средство «раз в неделю»: держать 10–15 минут на вымытых волосах, чтобы кератин в составе успел заполнить повреждённые участки волоса.",
    highlights: ["Кератин в составе", "Держать 10–15 минут", "Для окрашенных и повреждённых волос"],
    usage:
      "После шампуня нанести на влажные волосы от середины длины к кончикам, выдержать 10–15 минут и смыть. Раз в неделю.",
  },
  {
    slug: "hair-spray-termozashita",
    name: "Несмываемый спрей «Термозащита»",
    category: "hair",
    price: 300,
    volume: "150 мл",
    hue: 14,
    shortDescription: "Спрей перед укладкой феном или утюжком, не утяжеляет волосы.",
    description:
      "Лёгкий спрей распыляется на влажные волосы перед укладкой — идея в невидимой плёнке, которая должна принимать нагрев фена или утюжка на себя, а не на сам волос.",
    highlights: ["Перед феном или утюжком", "Несмываемая формула", "Лёгкий спрей без утяжеления"],
    usage:
      "Распылить на влажные волосы по всей длине перед укладкой феном или утюжком; не смывать.",
  },
  {
    slug: "hair-oil-gladkost",
    name: "Масло для кончиков волос «Гладкость»",
    category: "hair",
    price: 380,
    volume: "50 мл",
    hue: 40,
    shortDescription: "Сухое масло с аргановым маслом для секущихся кончиков.",
    description:
      "Пара капель на сухих кончиках — масло задумано «сухим» на ощупь, чтобы им можно было пользоваться и утром перед выходом, не пересушивая волосы у корней.",
    highlights: ["Аргановое масло", "Наносится на кончики", "Не утяжеляет корни"],
    usage:
      "Нанести 2–3 капли на ладони и распределить по кончикам волос; не наносить на корни.",
  },
  {
    slug: "hair-tonic-cold-blond",
    name: "Тонирующий бальзам «Холодный блонд»",
    category: "hair",
    price: 360,
    volume: "200 мл",
    hue: 262,
    shortDescription: "Тонирующий бальзам для осветлённых волос против желтизны.",
    description:
      "Фиолетовый пигмент в составе задуман для нейтрализации жёлтого подтона на осветлённых волосах — держать не дольше времени, указанного на упаковке, иначе оттенок будет холоднее ожидаемого.",
    highlights: ["Против желтизны осветлённых волос", "Фиолетовый пигмент", "Держать по инструкции на упаковке"],
    usage:
      "Нанести на вымытые влажные волосы вместо бальзама, выдержать время по инструкции на упаковке и тщательно смыть. Сначала проверить на небольшой пряди.",
  },

  // Макияж
  {
    slug: "makeup-base-vtoraya-kozha",
    name: "Тональный крем «Вторая кожа»",
    category: "makeup",
    price: 480,
    volume: "30 мл",
    hue: 18,
    badge: "Бестселлер",
    shortDescription: "Тональный крем с лёгким покрытием, который не забивается в поры.",
    description:
      "Полупрозрачная текстура задумана так, будто выравнивает тон, но не превращается в «маску» — поры и лёгкие неровности остаются видны, но выглядят гораздо мягче.",
    highlights: ["Лёгкое полупрозрачное покрытие", "Не забивает поры (по задумке)", "Растушёвывается пальцами или спонжем"],
    usage:
      "Нанести небольшое количество на лицо и растушевать пальцами, кистью или влажным спонжем.",
  },
  {
    slug: "mascara-obyom-247",
    name: "Тушь для ресниц «Объём 24/7»",
    category: "makeup",
    price: 260,
    volume: "10 мл",
    hue: 305,
    shortDescription: "Тушь для объёма ресниц без комочков, держится весь день.",
    description:
      "Изогнутая щёточка задумана так, чтобы прокрашивать ресницы у самых корней и разделять их без комочков — по идее бренда, тушь не должна осыпаться и «плыть» к вечеру.",
    highlights: ["Щёточка с изгибом", "Без комочков", "Держится весь день (по задумке)"],
    usage:
      "Нанести от корней к кончикам ресниц зигзагообразным движением, давая высохнуть между слоями.",
  },
  {
    slug: "lipstick-barhatnye-guby",
    name: "Матовая помада «Бархатные губы»",
    category: "makeup",
    price: 300,
    volume: "3.5 г",
    hue: 14,
    shortDescription: "Матовая помада, оттенок «Тёплый терракот», не сушит губы.",
    description:
      "Матовая, но не «меловая» текстура: помада задумана с включением лёгких масел, чтобы матовый финиш не превращался в сухость к середине дня.",
    highlights: ["Оттенок «Тёплый терракот»", "Матовый финиш", "С маслами в составе против сухости"],
    usage:
      "Нанести по контуру губ; при желании промокнуть салфеткой и нанести второй слой.",
  },
  {
    slug: "eyeshadow-palette-zakat",
    name: "Палетка теней «Закат»",
    category: "makeup",
    price: 540,
    volume: "9 оттенков",
    hue: 8,
    badge: "Новинка",
    shortDescription: "Палетка из 9 тёплых оттенков — от бежевого до глубокого бордового.",
    description:
      "Матовые и сатиновые тени в одной палитре: светлые оттенки — для базы и хайлайта века, тёмные — для растушёвки складки и лёгкой стрелки без подводки.",
    highlights: ["9 оттенков в одной палитре", "Матовые и сатиновые текстуры", "От базового бежевого до бордового"],
    usage:
      "Светлые оттенки — на подвижное веко и под бровь, средние — в складку, тёмные — вдоль линии ресниц; тщательно растушёвывать.",
  },
  {
    slug: "highlighter-lunniy-svet",
    name: "Хайлайтер «Лунный свет»",
    category: "makeup",
    price: 340,
    volume: "15 мл",
    hue: 252,
    shortDescription: "Жидкий хайлайтер для лёгкого сияния скул и верхней губы.",
    description:
      "Жидкая формула смешивается с тональным средством или наносится точечно поверх — задумана как «влажное» сияние, а не заметные блёстки.",
    highlights: ["Жидкая текстура", "Смешивается с тональным средством", "Мягкое сияние без крупных блёсток"],
    usage:
      "Нанести точечно на скулы и спинку носа или смешать с тональным средством; растушевать пальцами.",
  },

  // Парфюмерия
  {
    slug: "edt-utrenniy-sad",
    name: "Туалетная вода «Утренний сад»",
    category: "fragrance",
    price: 760,
    volume: "50 мл",
    hue: 78,
    shortDescription: "Цветочно-цитрусовый аромат для повседневной носки.",
    description:
      "Верхние ноты бергамота и зелёного яблока задуманы лёгкими и «утренними», в сердце аромата — белые цветы, в шлейфе — едва заметный мускус, чтобы аромат не был навязчивым в течение дня.",
    highlights: ["Цветочно-цитрусовый аромат", "Лёгкий шлейф", "Для повседневной носки"],
    usage:
      "Распылять на сухую кожу с расстояния 15–20 см: на запястья, шею и за ушами.",
  },
  {
    slug: "perfume-polnochny-yantar",
    name: "Духи «Полночный янтарь»",
    category: "fragrance",
    price: 990,
    volume: "50 мл",
    hue: 235,
    badge: "Бестселлер",
    shortDescription: "Плотный восточный аромат с янтарём и пряностями для вечера.",
    description:
      "Восточная композиция с янтарём, ванилью и лёгкой пряностью задумана «вечерней» — держится, по легенде бренда, несколько часов и оставляет плотный шлейф.",
    highlights: ["Янтарь и пряности", "Плотный шлейф", "Для вечернего образа"],
    usage:
      "Наносить 1–2 пшика на запястья и шею; насыщенный аромат раскрывается в течение нескольких часов.",
  },
  {
    slug: "body-mist-vanil-kokos",
    name: "Мист для тела «Ваниль и кокос»",
    category: "fragrance",
    price: 320,
    volume: "200 мл",
    hue: 36,
    shortDescription: "Лёгкий мист для тела с ванильно-кокосовым ароматом.",
    description:
      "Мист легче туалетной воды и задуман как повседневное освежение после душа — сладковатый ванильно-кокосовый шлейф держится недолго, но приятно ощущается вблизи.",
    highlights: ["Ванильно-кокосовый аромат", "Легче туалетной воды", "После душа или в течение дня"],
    usage:
      "Распылять на чистую кожу тела с расстояния около 20 см — после душа или в течение дня.",
  },
  {
    slug: "solid-perfume-karmanny-aromat",
    name: "Твёрдые духи «Карманный аромат»",
    category: "fragrance",
    price: 260,
    volume: "8 г",
    hue: 352,
    badge: "Новинка",
    shortDescription: "Твёрдые духи в мини-формате — наносятся пальцем, помещаются в карман.",
    description:
      "Восковая база тает от тепла кожи — компактную баночку задумали как аромат «с собой»: в сумку, в карман, чтобы освежить запястья без флакона.",
    highlights: ["Мини-формат", "Наносится пальцем", "Удобно брать с собой"],
    usage:
      "Нанести небольшое количество пальцем на запястья, шею и за ушами: тепло кожи растапливает воск.",
  },
  {
    slug: "diffuser-teploe-derevo",
    name: "Аромадиффузор для дома «Тёплое дерево»",
    category: "fragrance",
    price: 590,
    volume: "100 мл + палочки",
    hue: 24,
    shortDescription: "Диффузор для дома с древесно-пряным ароматом, без открытого огня.",
    description:
      "Ротанговые палочки медленно распространяют древесно-пряный аромат по комнате — задуман как альтернатива свече, для которой не нужно следить за огнём.",
    highlights: ["Без открытого огня", "Ротанговые палочки в комплекте", "Древесно-пряный аромат"],
    usage:
      "Открыть флакон, вставить палочки; через несколько часов аромат раскроется. Переворачивать палочки раз в несколько дней.",
  },

  // Наборы и подарки
  {
    slug: "set-mini-ukhod",
    name: "Набор «Мини-уход»",
    category: "gifts",
    price: 690,
    volume: "3 × 30 мл",
    hue: 330,
    shortDescription: "Крем, сыворотка и тонер в мини-формате — попробовать базовый уход.",
    description:
      "Компактные версии трёх средств для лица собраны в одну коробку — задуман как способ познакомиться с уходом «Lumora», не покупая полноразмерные флаконы сразу.",
    highlights: ["Крем + сыворотка + тонер", "Мини-объёмы", "Удобно для знакомства с брендом"],
    usage:
      "Использовать по порядку — тонер, сыворотка, крем — утром и вечером; мини-форматы удобно брать с собой.",
  },
  {
    slug: "set-spa-vecher",
    name: "Подарочный набор «Спа-вечер»",
    category: "gifts",
    price: 890,
    volume: "3 предмета",
    hue: 140,
    badge: "Новинка",
    shortDescription: "Скраб, крем-масло для тела и ароматическая свеча в подарочной коробке.",
    description:
      "Набор задуман как «вечер дома»: скраб для душа, крем-масло для тела после него и свеча, чтобы завершить ритуал — упакован в коробку без дополнительной подарочной обёртки.",
    highlights: ["Скраб + крем-масло + свеча", "Подарочная коробка", "Готовый сценарий домашнего спа"],
    usage:
      "Сначала скраб в душе, затем крем-масло на влажную кожу; свечу зажигать в безопасном месте и не оставлять без присмотра.",
  },
  {
    slug: "set-full-color-lips",
    name: "Набор для губ «Полный цвет»",
    category: "gifts",
    price: 620,
    volume: "3 предмета",
    hue: 345,
    shortDescription: "Помада, блеск и карандаш для губ в одном оттенке.",
    description:
      "Три текстуры одного оттенкового семейства — задуманы так, чтобы карандашом очертить контур, помадой закрасить, а блеском добавить объём в центр губ.",
    highlights: ["Помада + блеск + карандаш", "Один оттенок, три текстуры", "Готовое сочетание без подбора"],
    usage:
      "Очертить губы карандашом, закрасить помадой, добавить блеск в центр для объёма.",
  },
  {
    slug: "set-v-puti-travel",
    name: "Дорожный набор «В пути»",
    category: "gifts",
    price: 450,
    volume: "4 × 50 мл",
    hue: 195,
    shortDescription: "Мини-версии шампуня, геля для душа и крема для ручной клади.",
    description:
      "Объёмы каждого флакона подобраны под ограничения ручной клади в самолёте — задуман для тех, кто не хочет переливать средства из полноразмерных флаконов перед поездкой.",
    highlights: ["Объёмы для ручной клади", "Шампунь + гель для душа + крем", "Компактный чехол в комплекте"],
    usage:
      "Миниатюры рассчитаны на поездки и ручную кладь — пользоваться как полноразмерными средствами.",
  },
  {
    slug: "set-first-date-care",
    name: "Набор «Первое свидание с уходом»",
    category: "gifts",
    price: 560,
    volume: "3 предмета",
    hue: 268,
    shortDescription: "Базовый стартовый набор для тех, кто раньше не пользовался уходом.",
    description:
      "Три шага без лишнего выбора: очищение, увлажнение и защита — набор задуман для тех, кто теряется в каталоге и хочет начать с одного понятного набора вместо десяти отдельных баночек.",
    highlights: ["Очищение + увлажнение + защита", "Понятная последовательность", "Стартовый набор для новичков"],
    usage:
      "Утром и вечером: сначала очищение, затем увлажнение; днём — защита.",
  },
];

export function getShopCategory(slug: string): ShopCategory | undefined {
  return shopCategories.find((c) => c.slug === slug);
}

export function getShopProduct(slug: string): ShopProduct | undefined {
  return shopProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ShopCategorySlug): ShopProduct[] {
  return shopProducts.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("ru-RU")} ₴`;
}

// ---------------------------------------------------------------- pictures
// Every picture is a 3D render made by scripts/shop-art (`npm run shop-art`);
// the files live in public/shop-art. There are no photographs: the products
// don't exist, and photos of real cosmetics would pass off another brand's
// goods as Lumora's. See public/SOURCES.md.
export interface ShopImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short caption for the gallery thumbnail. */
  label: string;
}

const ART = "/shop-art";
export const shopHeroImage: ShopImage = {
  src: `${ART}/hero.webp`,
  width: 1250,
  height: 1000,
  alt: "Три подиума с продуктами Lumora на фоне арки: лосьон для рук, духи «Полночный янтарь» и маска для волос",
  label: "Витрина",
};

export function getCategoryImage(category: ShopCategory): ShopImage {
  return {
    src: `${ART}/categories/${category.slug}.webp`,
    width: 1200,
    height: 900,
    alt: `${category.title}: продукты Lumora на подиуме`,
    label: category.shortTitle,
  };
}

// The three shots of every product (see scripts/shop-art/main.js, VIEWS).
// A gift set's third shot is taken from above rather than beside a carton.
export function getProductImages(product: Pick<ShopProduct, "slug" | "name" | "category">): ShopImage[] {
  const isSet = product.category === "gifts";
  const views = [
    { label: "Общий вид", alt: "общий вид" },
    { label: "Крупный план", alt: "крупный план" },
    isSet ? { label: "Сверху", alt: "вид сверху" } : { label: "С коробкой", alt: "рядом с картонной коробкой" },
  ];
  return views.map((v, i) => ({
    src: `${ART}/products/${product.slug}-${i + 1}.webp`,
    width: 1000,
    height: 1250,
    alt: `${product.name} — ${v.alt} (3D-иллюстрация)`,
    label: v.label,
  }));
}

// ---------------------------------------------------------- recommendations
// Categories that are bought together: someone looking at a face cream may
// also want a serum or a mask, but also a body product from the same routine.
// Ordered by relevance.
const COMPLEMENTS: Record<ShopCategorySlug, ShopCategorySlug[]> = {
  "face-care": ["gifts", "body-care", "makeup"],
  "body-care": ["fragrance", "gifts", "face-care"],
  hair: ["body-care", "gifts", "face-care"],
  makeup: ["face-care", "gifts", "fragrance"],
  fragrance: ["body-care", "gifts", "makeup"],
  gifts: ["fragrance", "face-care", "body-care"],
};

/**
 * How many of the `limit` "Похожие товары" slots go to the product's own
 * category (the closest alternatives); the rest go to complementary categories
 * (see COMPLEMENTS) — things people buy *together* with it.
 *
 * TODO(human): decide the rule. Returning `limit`, as now, means a face cream's
 * page only ever shows four other face products — never the body butter or the
 * gift set that goes with it. Think about what a shopper looking at THIS product
 * wants next: a cheaper alternative, or something to add to the basket? You have
 * `product.price`, `product.category` and `product.badge` to go on.
 */
function sameCategorySlots(product: ShopProduct, limit: number): number {
  return limit;
}

/**
 * "Похожие товары" on a product page: `sameCategorySlots` products from the
 * same category, then products from complementary categories (bestsellers
 * before the rest), then — if there still aren't enough — whatever is left of
 * the category. Never the product itself, never a duplicate.
 */
export function getRelatedProducts(product: ShopProduct, limit = 4): ShopProduct[] {
  const rank = (p: ShopProduct) => (p.badge === "Бестселлер" ? 0 : p.badge === "Новинка" ? 1 : 2);
  const sameCategory = shopProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .sort((a, b) => rank(a) - rank(b));
  const complementary = COMPLEMENTS[product.category].flatMap((c) =>
    shopProducts.filter((p) => p.category === c).sort((a, b) => rank(a) - rank(b)),
  );
  const own = Math.max(0, Math.min(limit, sameCategorySlots(product, limit)));
  const seen = new Set<string>();
  return [...sameCategory.slice(0, own), ...complementary, ...sameCategory.slice(own)]
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .slice(0, limit);
}
