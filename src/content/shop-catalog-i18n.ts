// Ukrainian and English texts of the Lumora demo catalogue (src/content/shop.ts
// holds the Russian originals, the prices, hues and pictures). Keyed by product
// slug: a product missing here falls back to its Russian text, so adding a
// product to shop.ts never breaks the other languages — but do translate it.
//
// The pictures are 3D renders with the Russian names printed on the labels
// (scripts/shop-art); they stay as they are in every language.

export interface ShopProductText {
  name: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  usage: string;
}

export const productTextUk: Record<string, ShopProductText> = {
  "face-cream-oblako": {
    name: "Зволожувальний крем «Хмара»",
    shortDescription: "Легкий крем із гіалуроновою кислотою для сухої та зневодненої шкіри.",
    description:
      "Кремова текстура швидко вбирається й залишає на шкірі тонку «дихаючу» плівку. Формула тримається на трьох молекулярних вагах гіалуронової кислоти — так зволоження працює і на поверхні, і в глибших шарах шкіри.",
    highlights: ["3 види гіалуронової кислоти", "Без віддушок", "Для сухої та зневодненої шкіри"],
    usage: "Наносити на очищену шкіру обличчя й шиї вранці та ввечері, м’яко розподіляючи масажними рухами.",
  },
  "face-serum-siyanie": {
    name: "Сироватка з вітаміном C «Сяйво»",
    shortDescription: "Ранкова сироватка для тьмяної шкіри й нерівного тону.",
    description:
      "Стабілізований вітамін C у поєднанні з феруловою кислотою — формула, вигадана так, ніби вона захищає шкіру від зовнішнього середовища впродовж дня й поступово вирівнює тон обличчя.",
    highlights: ["10% вітаміну C", "Наноситься вранці під крем", "Флакон із дозатором-піпеткою"],
    usage: "Уранці нанести 3–4 краплі на очищену шкіру, дати вбратися й закріпити кремом; удень — разом із сонцезахисним засобом.",
  },
  "face-gel-chistiy-list": {
    name: "Очищувальний гель «Чистий аркуш»",
    shortDescription: "Гель для вмивання жирної та комбінованої шкіри, не стягує шкіру.",
    description:
      "М’яка гелева формула знімає макіяж і міський пил, не порушуючи захисний бар’єр шкіри. Задуманий без сульфатів — піна не «рипить», а шкіра після вмивання не відчувається сухою.",
    highlights: ["Без сульфатів", "pH, комфортний для шкіри", "Для жирної та комбінованої шкіри"],
    usage: "Нанести на вологу шкіру, спінити, помасажувати 30 секунд і змити теплою водою — вранці та ввечері.",
  },
  "face-mask-regeneratsiya": {
    name: "Нічна маска «Регенерація»",
    shortDescription: "Щільна нічна маска з ретинолом для відновлення шкіри уві сні.",
    description:
      "Текстура-бальзам наноситься останнім кроком вечірнього догляду й працює, поки шкіра відпочиває. У формулу закладено низький відсоток ретинолу — ніби спеціально дібраний для чутливої шкіри, яка лише знайомиться з цим компонентом.",
    highlights: ["Низька концентрація ретинолу", "Лише вечірнє застосування", "Щільна текстура-бальзам"],
    usage: "Увечері останнім кроком догляду нанести тонким шаром, оминаючи зону навколо очей; уранці вмитися. Починати з двох разів на тиждень.",
  },
  "face-toner-balans": {
    name: "Тонер «Баланс»",
    shortDescription: "Тонер без спирту для звуження пор і підготовки шкіри до догляду.",
    description:
      "Водно-трав’яна формула без спирту задумана як другий крок після вмивання: знімає залишки жорсткої води й візуально вирівнює поверхню шкіри перед сироваткою або кремом.",
    highlights: ["Без спирту", "Наноситься ватним диском або долонями", "Підходить для щоденного використання"],
    usage: "Після вмивання нанести на ватний диск або долоні й промокнути обличчя та шию, потім — сироватка або крем.",
  },
  "body-butter-shelk": {
    name: "Крем-олія для тіла «Шовк»",
    shortDescription: "Щільна крем-олія з олією ши для дуже сухої шкіри тіла.",
    description:
      "Батер тане при контакті зі шкірою й залишає щільну захисну плівку — вигаданий для холодного сезону й для шкіри, якій звичайного лосьйону не вистачає.",
    highlights: ["Олія ши у складі", "Щільна текстура-батер", "Для дуже сухої шкіри"],
    usage: "Після душу нанести на злегка вологу шкіру тіла, приділяючи увагу ліктям і колінам.",
  },
  "body-scrub-coffee-ritual": {
    name: "Скраб для тіла «Кавовий ритуал»",
    shortDescription: "Скраб із меленою кавою та кокосовою олією для душу двічі на тиждень.",
    description:
      "Великі кавові частинки механічно відлущують шкіру, а кокосова олія в основі одразу її пом’якшує, не даючи відчуття «стягнутості» після скрабу.",
    highlights: ["Мелена кава + кокосова олія", "2 рази на тиждень", "Змивається теплою водою"],
    usage: "Під час душу круговими рухами нанести на вологу шкіру двічі на тиждень; змити теплою водою. Не наносити на подразнену шкіру.",
  },
  "hand-lotion-barhat": {
    name: "Лосьйон для рук «Оксамит»",
    shortDescription: "Легкий лосьйон для рук, який не залишає плівки на шкірі.",
    description:
      "Компактний флакон для сумки: лосьйон вбирається за кілька секунд, тому його вигадали як засіб, яким можна користуватися просто на роботі, між задачами.",
    highlights: ["Швидко вбирається", "Компактний флакон", "Без липкої плівки"],
    usage: "Наносити на чисті сухі руки впродовж дня за потреби.",
  },
  "shower-gel-sea-breeze": {
    name: "Гель для душу «Морський бриз»",
    shortDescription: "Освіжальний гель для душу з морською сіллю та легким водним ароматом.",
    description:
      "Прозорий гель із м’якою піною й водно-квітковим ароматом — задуманий як ранковий контрастний душ у пляшці: бадьорить, але не сушить шкіру навіть за тривалого використання.",
    highlights: ["Легкий водний аромат", "М’яка піна", "Для щоденного душу"],
    usage: "Нанести на вологу мочалку або долоні, спінити, розподілити по тілу й змити водою.",
  },
  "body-cream-tonus": {
    name: "Антицелюлітний крем «Тонус»",
    shortDescription: "Крем із кофеїном для масажу проблемних зон тіла.",
    description:
      "Текстура крему розігріває шкіру під час масажних рухів — ідея в тому, щоб використовувати його 5–7 хвилин після душу, злегка розминаючи шкіру від щиколоток угору.",
    highlights: ["Кофеїн у складі", "Розігрівальний ефект під час масажу", "Наноситься після душу"],
    usage: "Після душу наносити на проблемні зони й масажувати 5–7 хвилин рухами знизу вгору.",
  },
  "shampoo-obyom": {
    name: "Шампунь «Об’єм»",
    shortDescription: "Шампунь для тонкого волосся без обтяжливих силіконів.",
    description:
      "Формула без «важких» силіконів задумана так, щоб не склеювати волосся біля коренів — після миття волосся має виглядати пишнішим, а не просто чистим.",
    highlights: ["Без обтяжливих силіконів", "Для тонкого волосся", "Наноситься на вологе волосся"],
    usage: "Нанести на вологе волосся, спінити, помасажувати шкіру голови й ретельно змити; за потреби повторити.",
  },
  "hair-mask-vosstanovlenie": {
    name: "Маска для волосся «Відновлення»",
    shortDescription: "Маска з кератином для пошкодженого й фарбованого волосся.",
    description:
      "Щільна маска-крем задумана як засіб «раз на тиждень»: тримати 10–15 хвилин на вимитому волоссі, щоб кератин у складі встиг заповнити пошкоджені ділянки волосини.",
    highlights: ["Кератин у складі", "Тримати 10–15 хвилин", "Для фарбованого й пошкодженого волосся"],
    usage: "Після шампуню нанести на вологе волосся від середини довжини до кінчиків, витримати 10–15 хвилин і змити. Раз на тиждень.",
  },
  "hair-spray-termozashita": {
    name: "Незмивний спрей «Термозахист»",
    shortDescription: "Спрей перед укладанням феном або праскою, не обтяжує волосся.",
    description:
      "Легкий спрей розпилюється на вологе волосся перед укладанням — ідея в невидимій плівці, яка має брати нагрівання фена чи праски на себе, а не на саму волосину.",
    highlights: ["Перед феном або праскою", "Незмивна формула", "Легкий спрей без обтяження"],
    usage: "Розпилити на вологе волосся по всій довжині перед укладанням феном або праскою; не змивати.",
  },
  "hair-oil-gladkost": {
    name: "Олія для кінчиків волосся «Гладкість»",
    shortDescription: "Суха олія з аргановою олією для посічених кінчиків.",
    description:
      "Кілька крапель на сухих кінчиках — олія задумана «сухою» на дотик, щоб нею можна було користуватися й уранці перед виходом, не пересушуючи волосся біля коренів.",
    highlights: ["Арганова олія", "Наноситься на кінчики", "Не обтяжує корені"],
    usage: "Нанести 2–3 краплі на долоні й розподілити по кінчиках волосся; не наносити на корені.",
  },
  "hair-tonic-cold-blond": {
    name: "Тонувальний бальзам «Холодний блонд»",
    shortDescription: "Тонувальний бальзам для освітленого волосся проти жовтизни.",
    description:
      "Фіолетовий пігмент у складі задуманий для нейтралізації жовтого підтону на освітленому волоссі — тримати не довше, ніж зазначено на упаковці, інакше відтінок буде холоднішим, ніж очікувалося.",
    highlights: ["Проти жовтизни освітленого волосся", "Фіолетовий пігмент", "Тримати за інструкцією на упаковці"],
    usage: "Нанести на вимите вологе волосся замість бальзаму, витримати час за інструкцією на упаковці й ретельно змити. Спершу перевірити на невеликому пасмі.",
  },
  "makeup-base-vtoraya-kozha": {
    name: "Тональний крем «Друга шкіра»",
    shortDescription: "Тональний крем із легким покриттям, який не забиває пори.",
    description:
      "Напівпрозора текстура задумана так, ніби вирівнює тон, але не перетворюється на «маску» — пори й легкі нерівності лишаються видимими, але виглядають значно м’якше.",
    highlights: ["Легке напівпрозоре покриття", "Не забиває пори (за задумом)", "Розтушовується пальцями або спонжем"],
    usage: "Нанести невелику кількість на обличчя й розтушувати пальцями, пензлем або вологим спонжем.",
  },
  "mascara-obyom-247": {
    name: "Туш для вій «Об’єм 24/7»",
    shortDescription: "Туш для об’єму вій без грудочок, тримається весь день.",
    description:
      "Вигнута щіточка задумана так, щоб профарбовувати вії біля самих коренів і розділяти їх без грудочок — за ідеєю бренду, туш не має осипатися й «пливти» до вечора.",
    highlights: ["Щіточка з вигином", "Без грудочок", "Тримається весь день (за задумом)"],
    usage: "Наносити від коренів до кінчиків вій зигзагоподібним рухом, даючи висохнути між шарами.",
  },
  "lipstick-barhatnye-guby": {
    name: "Матова помада «Оксамитові губи»",
    shortDescription: "Матова помада відтінку «Теплий теракот», не сушить губи.",
    description:
      "Матова, але не «крейдяна» текстура: помаду задумано з легкими оліями, щоб матовий фініш не перетворювався на сухість до середини дня.",
    highlights: ["Відтінок «Теплий теракот»", "Матовий фініш", "З оліями у складі проти сухості"],
    usage: "Нанести по контуру губ; за бажання промокнути серветкою й нанести другий шар.",
  },
  "eyeshadow-palette-zakat": {
    name: "Палетка тіней «Захід сонця»",
    shortDescription: "Палетка з 9 теплих відтінків — від бежевого до глибокого бордового.",
    description:
      "Матові й сатинові тіні в одній палітрі: світлі відтінки — для бази й хайлайту повіки, темні — для розтушовування складки й легкої стрілки без підводки.",
    highlights: ["9 відтінків в одній палітрі", "Матові й сатинові текстури", "Від базового бежевого до бордового"],
    usage: "Світлі відтінки — на рухому повіку й під брову, середні — у складку, темні — уздовж лінії вій; ретельно розтушовувати.",
  },
  "highlighter-lunniy-svet": {
    name: "Хайлайтер «Місячне світло»",
    shortDescription: "Рідкий хайлайтер для легкого сяйва вилиць і верхньої губи.",
    description:
      "Рідка формула змішується з тональним засобом або наноситься точково зверху — задумана як «вологе» сяйво, а не помітні блискітки.",
    highlights: ["Рідка текстура", "Змішується з тональним засобом", "М’яке сяйво без великих блискіток"],
    usage: "Нанести точково на вилиці й спинку носа або змішати з тональним засобом; розтушувати пальцями.",
  },
  "edt-utrenniy-sad": {
    name: "Туалетна вода «Ранковий сад»",
    shortDescription: "Квітково-цитрусовий аромат для щоденного носіння.",
    description:
      "Верхні ноти бергамоту й зеленого яблука задумані легкими й «ранковими», у серці аромату — білі квіти, у шлейфі — ледь помітний мускус, щоб аромат не був нав’язливим упродовж дня.",
    highlights: ["Квітково-цитрусовий аромат", "Легкий шлейф", "Для щоденного носіння"],
    usage: "Розпилювати на суху шкіру з відстані 15–20 см: на зап’ястя, шию й за вухами.",
  },
  "perfume-polnochny-yantar": {
    name: "Парфуми «Опівнічний бурштин»",
    shortDescription: "Щільний східний аромат із бурштином і прянощами для вечора.",
    description:
      "Східна композиція з бурштином, ваніллю й легкою прянощею задумана «вечірньою» — тримається, за легендою бренду, кілька годин і залишає щільний шлейф.",
    highlights: ["Бурштин і прянощі", "Щільний шлейф", "Для вечірнього образу"],
    usage: "Наносити 1–2 пшики на зап’ястя й шию; насичений аромат розкривається впродовж кількох годин.",
  },
  "body-mist-vanil-kokos": {
    name: "Міст для тіла «Ваніль і кокос»",
    shortDescription: "Легкий міст для тіла з ванільно-кокосовим ароматом.",
    description:
      "Міст легший за туалетну воду й задуманий як щоденне освіження після душу — солодкуватий ванільно-кокосовий шлейф тримається недовго, але приємно відчувається зблизька.",
    highlights: ["Ванільно-кокосовий аромат", "Легший за туалетну воду", "Після душу або впродовж дня"],
    usage: "Розпилювати на чисту шкіру тіла з відстані близько 20 см — після душу або впродовж дня.",
  },
  "solid-perfume-karmanny-aromat": {
    name: "Тверді парфуми «Кишеньковий аромат»",
    shortDescription: "Тверді парфуми в міні-форматі — наносяться пальцем, уміщаються в кишеню.",
    description:
      "Воскова основа тане від тепла шкіри — компактну баночку задумали як аромат «із собою»: у сумку, у кишеню, щоб освіжити зап’ястя без флакона.",
    highlights: ["Міні-формат", "Наноситься пальцем", "Зручно брати з собою"],
    usage: "Нанести невелику кількість пальцем на зап’ястя, шию й за вухами: тепло шкіри розтоплює віск.",
  },
  "diffuser-teploe-derevo": {
    name: "Аромадифузор для дому «Тепле дерево»",
    shortDescription: "Дифузор для дому з деревно-пряним ароматом, без відкритого вогню.",
    description:
      "Ротангові палички повільно поширюють деревно-пряний аромат кімнатою — задуманий як альтернатива свічці, за вогнем якої не потрібно стежити.",
    highlights: ["Без відкритого вогню", "Ротангові палички в комплекті", "Деревно-пряний аромат"],
    usage: "Відкрити флакон, вставити палички; за кілька годин аромат розкриється. Перевертати палички раз на кілька днів.",
  },
  "set-mini-ukhod": {
    name: "Набір «Міні-догляд»",
    shortDescription: "Крем, сироватка й тонер у міні-форматі — спробувати базовий догляд.",
    description:
      "Компактні версії трьох засобів для обличчя зібрано в одну коробку — задуманий як спосіб познайомитися з доглядом «Lumora», не купуючи одразу повнорозмірні флакони.",
    highlights: ["Крем + сироватка + тонер", "Міні-об’єми", "Зручно для знайомства з брендом"],
    usage: "Використовувати по черзі — тонер, сироватка, крем — уранці та ввечері; міні-формати зручно брати з собою.",
  },
  "set-spa-vecher": {
    name: "Подарунковий набір «Спа-вечір»",
    shortDescription: "Скраб, крем-олія для тіла й ароматична свічка в подарунковій коробці.",
    description:
      "Набір задуманий як «вечір удома»: скраб для душу, крем-олія для тіла після нього й свічка, щоб завершити ритуал, — запакований у коробку без додаткової подарункової обгортки.",
    highlights: ["Скраб + крем-олія + свічка", "Подарункова коробка", "Готовий сценарій домашнього спа"],
    usage: "Спершу скраб у душі, потім крем-олія на вологу шкіру; свічку запалювати в безпечному місці й не залишати без нагляду.",
  },
  "set-full-color-lips": {
    name: "Набір для губ «Повний колір»",
    shortDescription: "Помада, блиск і олівець для губ в одному відтінку.",
    description:
      "Три текстури одного відтінкового сімейства — задумані так, щоб олівцем окреслити контур, помадою зафарбувати, а блиском додати об’єму в центр губ.",
    highlights: ["Помада + блиск + олівець", "Один відтінок, три текстури", "Готове поєднання без добору"],
    usage: "Окреслити губи олівцем, зафарбувати помадою, додати блиск у центр для об’єму.",
  },
  "set-v-puti-travel": {
    name: "Дорожній набір «У дорозі»",
    shortDescription: "Міні-версії шампуню, гелю для душу й крему для ручної поклажі.",
    description:
      "Об’єми кожного флакона дібрано під обмеження ручної поклажі в літаку — задуманий для тих, хто не хоче переливати засоби з повнорозмірних флаконів перед поїздкою.",
    highlights: ["Об’єми для ручної поклажі", "Шампунь + гель для душу + крем", "Компактний чохол у комплекті"],
    usage: "Мініатюри розраховані на поїздки й ручну поклажу — користуватися як повнорозмірними засобами.",
  },
  "set-first-date-care": {
    name: "Набір «Перше побачення з доглядом»",
    shortDescription: "Базовий стартовий набір для тих, хто раніше не користувався доглядом.",
    description:
      "Три кроки без зайвого вибору: очищення, зволоження й захист — набір задуманий для тих, хто губиться в каталозі й хоче почати з одного зрозумілого набору замість десяти окремих баночок.",
    highlights: ["Очищення + зволоження + захист", "Зрозуміла послідовність", "Стартовий набір для новачків"],
    usage: "Уранці та ввечері: спершу очищення, потім зволоження; удень — захист.",
  },
};

export const productTextEn: Record<string, ShopProductText> = {
  "face-cream-oblako": {
    name: "“Cloud” moisturising cream",
    shortDescription: "A light cream with hyaluronic acid for dry and dehydrated skin.",
    description:
      "The creamy texture absorbs quickly and leaves a thin “breathable” film on the skin. The formula relies on three molecular weights of hyaluronic acid — so the moisture works both on the surface and in the deeper layers of the skin.",
    highlights: ["3 kinds of hyaluronic acid", "Fragrance-free", "For dry and dehydrated skin"],
    usage: "Apply to cleansed skin of the face and neck morning and evening, spreading gently with massaging movements.",
  },
  "face-serum-siyanie": {
    name: "“Radiance” vitamin C serum",
    shortDescription: "A morning serum for dull skin and uneven tone.",
    description:
      "Stabilised vitamin C combined with ferulic acid — a formula imagined as if it protected the skin from the environment during the day and gradually evened out the complexion.",
    highlights: ["10% vitamin C", "Applied in the morning under a cream", "Bottle with a dropper"],
    usage: "In the morning, apply 3–4 drops to cleansed skin, let it absorb and seal with a cream; during the day, use with sunscreen.",
  },
  "face-gel-chistiy-list": {
    name: "“Clean Slate” cleansing gel",
    shortDescription: "A face wash for oily and combination skin that does not leave it tight.",
    description:
      "The soft gel formula removes make-up and city dust without disturbing the skin’s protective barrier. Designed sulfate-free — the lather doesn’t “squeak”, and the skin doesn’t feel dry after washing.",
    highlights: ["Sulfate-free", "Skin-friendly pH", "For oily and combination skin"],
    usage: "Apply to damp skin, work into a lather, massage for 30 seconds and rinse with warm water — morning and evening.",
  },
  "face-mask-regeneratsiya": {
    name: "“Regeneration” night mask",
    shortDescription: "A rich night mask with retinol to restore the skin while you sleep.",
    description:
      "The balm texture is the last step of the evening routine and works while the skin rests. The formula has a low percentage of retinol — as if chosen specially for sensitive skin that is only getting to know this ingredient.",
    highlights: ["Low retinol concentration", "Evening use only", "Rich balm texture"],
    usage: "In the evening, as the last step, apply a thin layer avoiding the eye area; wash your face in the morning. Start with twice a week.",
  },
  "face-toner-balans": {
    name: "“Balance” toner",
    shortDescription: "An alcohol-free toner to refine pores and prepare the skin for care.",
    description:
      "The alcohol-free water-and-herb formula is meant as the second step after cleansing: it removes the traces of hard water and visually evens the skin’s surface before a serum or cream.",
    highlights: ["Alcohol-free", "Applied with a cotton pad or hands", "Suitable for daily use"],
    usage: "After cleansing, apply to a cotton pad or your palms and pat over the face and neck, then follow with a serum or cream.",
  },
  "body-butter-shelk": {
    name: "“Silk” body butter",
    shortDescription: "A rich body butter with shea butter for very dry skin.",
    description:
      "The butter melts on contact with the skin and leaves a dense protective film — imagined for the cold season and for skin that an ordinary lotion isn’t enough for.",
    highlights: ["Contains shea butter", "Rich butter texture", "For very dry skin"],
    usage: "After a shower, apply to slightly damp skin, paying attention to elbows and knees.",
  },
  "body-scrub-coffee-ritual": {
    name: "“Coffee Ritual” body scrub",
    shortDescription: "A scrub with ground coffee and coconut oil for the shower twice a week.",
    description:
      "Coarse coffee particles exfoliate the skin mechanically, while the coconut oil base softens it right away, so the skin doesn’t feel tight after the scrub.",
    highlights: ["Ground coffee + coconut oil", "Twice a week", "Rinses off with warm water"],
    usage: "In the shower, massage onto damp skin in circular movements twice a week; rinse with warm water. Do not apply to irritated skin.",
  },
  "hand-lotion-barhat": {
    name: "“Velvet” hand lotion",
    shortDescription: "A light hand lotion that leaves no film on the skin.",
    description:
      "A compact bottle for your bag: the lotion absorbs in a few seconds, so it was imagined as something to use right at work, between tasks.",
    highlights: ["Absorbs quickly", "Compact bottle", "No sticky film"],
    usage: "Apply to clean, dry hands during the day as needed.",
  },
  "shower-gel-sea-breeze": {
    name: "“Sea Breeze” shower gel",
    shortDescription: "A refreshing shower gel with sea salt and a light aquatic scent.",
    description:
      "A clear gel with a soft lather and an aquatic-floral scent — imagined as a morning contrast shower in a bottle: it wakes you up but doesn’t dry the skin even with long use.",
    highlights: ["Light aquatic scent", "Soft lather", "For the daily shower"],
    usage: "Apply to a damp sponge or palms, work into a lather, spread over the body and rinse with water.",
  },
  "body-cream-tonus": {
    name: "“Tonus” anti-cellulite cream",
    shortDescription: "A caffeine cream for massaging problem areas of the body.",
    description:
      "The cream warms the skin during massage — the idea is to use it for 5–7 minutes after a shower, kneading the skin lightly from the ankles upwards.",
    highlights: ["Contains caffeine", "Warming effect during massage", "Applied after a shower"],
    usage: "After a shower, apply to problem areas and massage for 5–7 minutes with upward movements.",
  },
  "shampoo-obyom": {
    name: "“Volume” shampoo",
    shortDescription: "A shampoo for fine hair without weighing-down silicones.",
    description:
      "A formula without “heavy” silicones, designed not to glue the hair together at the roots — after washing, the hair should look fuller, not just clean.",
    highlights: ["No weighing-down silicones", "For fine hair", "Applied to wet hair"],
    usage: "Apply to wet hair, lather, massage the scalp and rinse thoroughly; repeat if needed.",
  },
  "hair-mask-vosstanovlenie": {
    name: "“Repair” hair mask",
    shortDescription: "A keratin mask for damaged and coloured hair.",
    description:
      "A rich cream mask meant as a once-a-week treatment: leave it on washed hair for 10–15 minutes so the keratin has time to fill the damaged parts of the hair.",
    highlights: ["Contains keratin", "Leave on for 10–15 minutes", "For coloured and damaged hair"],
    usage: "After shampooing, apply to damp hair from mid-lengths to ends, leave for 10–15 minutes and rinse. Once a week.",
  },
  "hair-spray-termozashita": {
    name: "“Heat Shield” leave-in spray",
    shortDescription: "A spray to use before blow-drying or straightening; does not weigh hair down.",
    description:
      "A light spray misted onto damp hair before styling — the idea is an invisible film that takes the heat of the dryer or straightener instead of the hair itself.",
    highlights: ["Before a dryer or straightener", "Leave-in formula", "Light spray, no weight"],
    usage: "Mist over the full length of damp hair before blow-drying or straightening; do not rinse.",
  },
  "hair-oil-gladkost": {
    name: "“Smooth” hair-ends oil",
    shortDescription: "A dry oil with argan oil for split ends.",
    description:
      "A couple of drops on dry ends — the oil is meant to feel “dry” to the touch, so you can use it in the morning before going out without weighing down the roots.",
    highlights: ["Argan oil", "Applied to the ends", "Doesn’t weigh down the roots"],
    usage: "Put 2–3 drops on your palms and spread over the ends of the hair; do not apply to the roots.",
  },
  "hair-tonic-cold-blond": {
    name: "“Cool Blonde” toning conditioner",
    shortDescription: "A toning conditioner for lightened hair, against brassiness.",
    description:
      "The violet pigment is meant to neutralise the yellow undertone of lightened hair — leave it on no longer than the time on the pack, or the shade will come out cooler than expected.",
    highlights: ["Against brassiness in lightened hair", "Violet pigment", "Leave on as the pack says"],
    usage: "Apply to washed, damp hair instead of conditioner, leave for the time stated on the pack and rinse thoroughly. Test on a small strand first.",
  },
  "makeup-base-vtoraya-kozha": {
    name: "“Second Skin” foundation",
    shortDescription: "A light-coverage foundation that does not clog pores.",
    description:
      "A sheer texture designed as if to even out the tone without turning into a “mask” — pores and small irregularities stay visible but look much softer.",
    highlights: ["Light sheer coverage", "Doesn’t clog pores (by design)", "Blends with fingers or a sponge"],
    usage: "Apply a small amount to the face and blend with fingers, a brush or a damp sponge.",
  },
  "mascara-obyom-247": {
    name: "“Volume 24/7” mascara",
    shortDescription: "A clump-free volumising mascara that lasts all day.",
    description:
      "The curved brush is designed to coat the lashes right at the roots and separate them without clumps — by the brand’s idea, the mascara shouldn’t flake or smudge by evening.",
    highlights: ["Curved brush", "No clumps", "Lasts all day (by design)"],
    usage: "Apply from roots to tips with a zigzag movement, letting each coat dry before the next.",
  },
  "lipstick-barhatnye-guby": {
    name: "“Velvet Lips” matte lipstick",
    shortDescription: "A matte lipstick in “Warm Terracotta” that doesn’t dry the lips.",
    description:
      "Matte but not chalky: the lipstick is imagined with light oils so the matte finish doesn’t turn into dryness by midday.",
    highlights: ["Shade “Warm Terracotta”", "Matte finish", "With oils against dryness"],
    usage: "Apply along the contour of the lips; blot with a tissue and add a second coat if you like.",
  },
  "eyeshadow-palette-zakat": {
    name: "“Sunset” eyeshadow palette",
    shortDescription: "A palette of 9 warm shades — from beige to deep burgundy.",
    description:
      "Matte and satin shadows in one palette: light shades for the base and highlighting the lid, dark ones for blending the crease and a soft wing without eyeliner.",
    highlights: ["9 shades in one palette", "Matte and satin textures", "From basic beige to burgundy"],
    usage: "Light shades on the lid and under the brow, medium in the crease, dark along the lash line; blend well.",
  },
  "highlighter-lunniy-svet": {
    name: "“Moonlight” highlighter",
    shortDescription: "A liquid highlighter for a soft glow on the cheekbones and upper lip.",
    description:
      "The liquid formula mixes with foundation or goes on top as spot highlights — meant as a “dewy” glow, not visible glitter.",
    highlights: ["Liquid texture", "Mixes with foundation", "Soft glow without coarse glitter"],
    usage: "Dab onto the cheekbones and the bridge of the nose or mix with foundation; blend with fingers.",
  },
  "edt-utrenniy-sad": {
    name: "“Morning Garden” eau de toilette",
    shortDescription: "A floral-citrus scent for everyday wear.",
    description:
      "Top notes of bergamot and green apple are meant to be light and “morning-like”, white flowers form the heart and a barely noticeable musk the trail, so the scent isn’t overwhelming during the day.",
    highlights: ["Floral-citrus scent", "Light trail", "For everyday wear"],
    usage: "Spray onto dry skin from 15–20 cm away: wrists, neck and behind the ears.",
  },
  "perfume-polnochny-yantar": {
    name: "“Midnight Amber” perfume",
    shortDescription: "A rich oriental scent with amber and spices for the evening.",
    description:
      "An oriental composition of amber, vanilla and a light spice, meant for the evening — by the brand’s legend it lasts several hours and leaves a dense trail.",
    highlights: ["Amber and spices", "Dense trail", "For an evening look"],
    usage: "Apply 1–2 sprays to the wrists and neck; the rich scent unfolds over several hours.",
  },
  "body-mist-vanil-kokos": {
    name: "“Vanilla & Coconut” body mist",
    shortDescription: "A light body mist with a vanilla-coconut scent.",
    description:
      "Lighter than an eau de toilette and meant as an everyday refresher after a shower — the sweetish vanilla-coconut trail doesn’t last long, but it is pleasant up close.",
    highlights: ["Vanilla-coconut scent", "Lighter than an eau de toilette", "After a shower or during the day"],
    usage: "Spray onto clean skin from about 20 cm away — after a shower or during the day.",
  },
  "solid-perfume-karmanny-aromat": {
    name: "“Pocket Scent” solid perfume",
    shortDescription: "A mini solid perfume — applied with a finger, fits in a pocket.",
    description:
      "The wax base melts from the warmth of the skin — the compact tin is meant as a scent to carry around: in a bag or a pocket, to refresh your wrists without a bottle.",
    highlights: ["Mini format", "Applied with a finger", "Easy to carry"],
    usage: "Apply a little with a finger to the wrists, neck and behind the ears: the warmth of the skin melts the wax.",
  },
  "diffuser-teploe-derevo": {
    name: "“Warm Wood” home diffuser",
    shortDescription: "A home diffuser with a woody-spicy scent and no open flame.",
    description:
      "Rattan sticks slowly spread a woody-spicy scent around the room — meant as an alternative to a candle, with no flame to watch.",
    highlights: ["No open flame", "Rattan sticks included", "Woody-spicy scent"],
    usage: "Open the bottle and insert the sticks; the scent will unfold in a few hours. Flip the sticks every few days.",
  },
  "set-mini-ukhod": {
    name: "“Mini Care” set",
    shortDescription: "Cream, serum and toner in mini sizes — to try the basic routine.",
    description:
      "Compact versions of three face products in one box — meant as a way to get to know “Lumora” care without buying full-size bottles straight away.",
    highlights: ["Cream + serum + toner", "Mini sizes", "Handy for getting to know the brand"],
    usage: "Use in order — toner, serum, cream — morning and evening; the minis are easy to take along.",
  },
  "set-spa-vecher": {
    name: "“Spa Evening” gift set",
    shortDescription: "Scrub, body butter and a scented candle in a gift box.",
    description:
      "The set is meant as an “evening at home”: a shower scrub, a body butter for afterwards and a candle to finish the ritual — packed in a box without extra gift wrapping.",
    highlights: ["Scrub + body butter + candle", "Gift box", "A ready home-spa routine"],
    usage: "First the scrub in the shower, then the body butter on damp skin; light the candle in a safe place and never leave it unattended.",
  },
  "set-full-color-lips": {
    name: "“Full Colour” lip set",
    shortDescription: "Lipstick, gloss and lip liner in one shade.",
    description:
      "Three textures from one shade family — meant to outline the contour with the liner, fill in with the lipstick and add volume to the centre of the lips with the gloss.",
    highlights: ["Lipstick + gloss + liner", "One shade, three textures", "A ready match, no guesswork"],
    usage: "Outline the lips with the liner, fill in with the lipstick, add gloss to the centre for volume.",
  },
  "set-v-puti-travel": {
    name: "“On the Road” travel set",
    shortDescription: "Mini shampoo, shower gel and cream for hand luggage.",
    description:
      "Each bottle is sized for hand-luggage limits on a plane — meant for those who don’t want to decant products from full-size bottles before a trip.",
    highlights: ["Sizes for hand luggage", "Shampoo + shower gel + cream", "Compact pouch included"],
    usage: "The minis are made for trips and hand luggage — use them like full-size products.",
  },
  "set-first-date-care": {
    name: "“First Date with Skincare” set",
    shortDescription: "A basic starter set for those who have never had a skincare routine.",
    description:
      "Three steps with no extra choices: cleansing, moisturising and protection — the set is meant for those who get lost in the catalogue and want to start with one clear set instead of ten separate jars.",
    highlights: ["Cleansing + moisturising + protection", "A clear sequence", "A starter set for beginners"],
    usage: "Morning and evening: cleanse first, then moisturise; protect during the day.",
  },
};
