import type { Metadata } from "next";
import {
  Comfortaa,
  Golos_Text,
  IBM_Plex_Sans,
  JetBrains_Mono,
  Manrope,
  Onest,
  Playfair_Display,
  Rubik,
  Unbounded,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import CommandPalette from "@/components/command-palette";
import ChatWidget from "@/components/chat-widget";
import CursorGlow from "@/components/cursor-glow";
import MotionFX from "@/components/motion-fx";

// Each section of the site has its own pair of typefaces (headings + text);
// which pair applies is decided in globals.css from <main data-section="…">.
// Every family here includes Cyrillic — the previous Geist didn't, so all
// Russian text was silently falling back to Arial.
//
// Only the default "portfolio" pair and the shared mono font are preloaded.
// The rest are declared with preload: false: the browser downloads a web
// font only when some text actually uses it, so a visitor who never opens
// /resume never pays for Playfair Display.
// (next/font needs every option written out literally — no shared consts.)
// Портфолио: главная, о себе, услуги, процесс, контакты
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--ff-manrope" });
const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--ff-onest" });
// Навыки и практика
const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--ff-unbounded", preload: false });
const plexSans = IBM_Plex_Sans({ subsets: ["latin", "cyrillic"], variable: "--ff-plex", preload: false });
// Резюме
const playfair = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--ff-playfair", preload: false });
const golos = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--ff-golos", preload: false });
// Служебные: политика конфиденциальности, 404
const comfortaa = Comfortaa({ subsets: ["latin", "cyrillic"], variable: "--ff-comfortaa", preload: false });
const rubik = Rubik({ subsets: ["latin", "cyrillic"], variable: "--ff-rubik", preload: false });
// Моноширинный — общий для всех разделов (подписи, код, цифры)
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--ff-jetbrains" });

const fontVariables = [
  manrope,
  onest,
  unbounded,
  plexSans,
  playfair,
  golos,
  comfortaa,
  rubik,
  jetbrainsMono,
]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — веб-разработчик`,
    template: `%s | ${profile.name}`,
  },
  metadataBase: getSiteUrl() ? new URL(getSiteUrl()!) : undefined,
  robots: getSiteUrl()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  description:
    "Веб-разработка, автоматизация и AI-инструменты. Реальные проекты на React, Next.js и Node.js — без демо-кейсов.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontVariables} h-full antialiased`}
    >
      {/* Extensions such as LanguageTool can add attributes before hydration. */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <CursorGlow />
        <MotionFX />
        {children}
        <CommandPalette />
        <ChatWidget />
        {/* VERCEL_ENV is set only by Vercel's own infra (any of
            production/preview/development there) — never locally or in CI.
            Off Vercel this component would still inject a script tag
            pointing at /_vercel/insights/script.js, a path that only
            resolves on Vercel's edge network; everywhere else that's a
            guaranteed 404 on every single page. */}
        {process.env.VERCEL_ENV && <Analytics />}
      </body>
    </html>
  );
}
