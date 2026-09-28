import {
  Alegreya_Sans,
  Bad_Script,
  Caveat,
  Comfortaa,
  Commissioner,
  Cormorant,
  Exo_2,
  Fira_Code,
  Fira_Sans,
  Golos_Text,
  IBM_Plex_Sans,
  JetBrains_Mono,
  Jost,
  Jura,
  Literata,
  Manrope,
  Montserrat,
  Montserrat_Alternates,
  Mulish,
  Nunito,
  Onest,
  Oswald,
  Play,
  Playfair_Display,
  Podkova,
  Prata,
  Press_Start_2P,
  Raleway,
  Rubik,
  Rubik_Glitch,
  Rubik_Mono_One,
  Russo_One,
  Sofia_Sans,
  Source_Sans_3,
  Ubuntu,
  Unbounded,
  Yeseva_One,
} from "next/font/google";

// Every page has its own pair of typefaces — headings + text. Which pair a
// page gets is decided in globals.css ("PER-PAGE TYPOGRAPHY") from
// <main data-page="…">. All families include Cyrillic.
//
//   page          headings               text
//   /             Manrope                Onest
//   /about        Yeseva One             Literata
//   /services     Oswald                 Fira Sans
//   /process      Podkova                Ubuntu
//   /contact      Caveat                 Nunito
//   /skills       Unbounded              IBM Plex Sans
//   /automation   Russo One              Exo 2
//   /stack        Montserrat Alternates  Montserrat
//   /tools        Rubik Mono One         Commissioner
//   /experience   Prata                  Alegreya Sans
//   /ai-lab       Jura                   Sofia Sans
//   /playground   Press Start 2P         Play
//   /code         Fira Code              Source Sans 3
//   /now          Bad Script             Raleway
//   /resume       Playfair Display       Golos Text
//   /privacy      Comfortaa              Rubik
//   /shop (+ /shop/*) Cormorant          Mulish
//   404           Rubik Glitch           Jost
//   (everywhere)  JetBrains Mono — labels, code, numbers
//
// Only the home page pair and the shared mono font are preloaded. The rest
// use preload: false: a browser downloads a web font only when text on the
// current page actually uses it, so each page pays only for its own fonts.
// next/font needs every option written out literally — no shared consts.

// Главная
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--ff-manrope" });
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--ff-onest" });
// Общий моноширинный
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--ff-jetbrains" });

// О себе
const yeseva = Yeseva_One({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-yeseva", preload: false });
const literata = Literata({ subsets: ["latin", "cyrillic"], variable: "--ff-literata", preload: false });
// Услуги
const oswald = Oswald({ subsets: ["latin", "cyrillic"], variable: "--ff-oswald", preload: false });
const firaSans = Fira_Sans({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], variable: "--ff-fira-sans", preload: false });
// Процесс
const podkova = Podkova({ subsets: ["latin", "cyrillic"], variable: "--ff-podkova", preload: false });
const ubuntu = Ubuntu({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "700"], variable: "--ff-ubuntu", preload: false });
// Контакты
const caveat = Caveat({ subsets: ["latin", "cyrillic"], variable: "--ff-caveat", preload: false });
const nunito = Nunito({ subsets: ["latin", "cyrillic"], variable: "--ff-nunito", preload: false });
// Навыки
const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--ff-unbounded", preload: false });
const plexSans = IBM_Plex_Sans({ subsets: ["latin", "cyrillic"], variable: "--ff-plex", preload: false });
// Автоматизация
const russo = Russo_One({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-russo", preload: false });
const exo = Exo_2({ subsets: ["latin", "cyrillic"], variable: "--ff-exo", preload: false });
// Карта стека
const montserratAlt = Montserrat_Alternates({ subsets: ["latin", "cyrillic"], weight: ["600", "700"], variable: "--ff-montserrat-alt", preload: false });
const montserrat = Montserrat({ subsets: ["latin", "cyrillic"], variable: "--ff-montserrat", preload: false });
// Инструменты
const rubikMono = Rubik_Mono_One({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-rubik-mono", preload: false });
const commissioner = Commissioner({ subsets: ["latin", "cyrillic"], variable: "--ff-commissioner", preload: false });
// Опыт
const prata = Prata({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-prata", preload: false });
const alegreyaSans = Alegreya_Sans({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "700"], variable: "--ff-alegreya-sans", preload: false });
// AI Lab
const jura = Jura({ subsets: ["latin", "cyrillic"], variable: "--ff-jura", preload: false });
const sofiaSans = Sofia_Sans({ subsets: ["latin", "cyrillic"], variable: "--ff-sofia-sans", preload: false });
// Песочница
const pressStart = Press_Start_2P({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-press-start", preload: false });
const play = Play({ subsets: ["latin", "cyrillic"], weight: ["400", "700"], variable: "--ff-play", preload: false });
// Код
const firaCode = Fira_Code({ subsets: ["latin", "cyrillic"], variable: "--ff-fira-code", preload: false });
const sourceSans = Source_Sans_3({ subsets: ["latin", "cyrillic"], variable: "--ff-source-sans", preload: false });
// Сейчас
const badScript = Bad_Script({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-bad-script", preload: false });
const raleway = Raleway({ subsets: ["latin", "cyrillic"], variable: "--ff-raleway", preload: false });
// Резюме
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--ff-playfair", preload: false });
const golos = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--ff-golos", preload: false });
// Политика конфиденциальности
const comfortaa = Comfortaa({ subsets: ["latin", "cyrillic"], variable: "--ff-comfortaa", preload: false });
const rubik = Rubik({ subsets: ["latin", "cyrillic"], variable: "--ff-rubik", preload: false });
// 404
const rubikGlitch = Rubik_Glitch({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--ff-rubik-glitch", preload: false });
const jost = Jost({ subsets: ["latin", "cyrillic"], variable: "--ff-jost", preload: false });
// Магазин (демо)
const cormorant = Cormorant({ subsets: ["latin", "cyrillic"], variable: "--ff-cormorant", preload: false });
const mulish = Mulish({ subsets: ["latin", "cyrillic"], variable: "--ff-mulish", preload: false });

export const fontVariables = [
  manrope,
  onest,
  jetbrainsMono,
  yeseva,
  literata,
  oswald,
  firaSans,
  podkova,
  ubuntu,
  caveat,
  nunito,
  unbounded,
  plexSans,
  russo,
  exo,
  montserratAlt,
  montserrat,
  rubikMono,
  commissioner,
  prata,
  alegreyaSans,
  jura,
  sofiaSans,
  pressStart,
  play,
  firaCode,
  sourceSans,
  badScript,
  raleway,
  playfair,
  golos,
  comfortaa,
  rubik,
  rubikGlitch,
  jost,
  cormorant,
  mulish,
]
  .map((f) => f.variable)
  .join(" ");
