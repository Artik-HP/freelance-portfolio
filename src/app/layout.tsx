import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import "./portfolio.css";
import { fontVariables } from "./fonts";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import CommandPalette from "@/components/command-palette";
import ChatWidget from "@/components/chat-widget";
import CursorGlow from "@/components/cursor-glow";
import MotionFX from "@/components/motion-fx";

// Per-page typefaces are declared in ./fonts.ts (see the table there).

export const metadata: Metadata = {
  title: {
    default: `${profile.name} (Artik-HP) — приложения, боты и сайты`,
    template: `%s | ${profile.name}`,
  },
  metadataBase: getSiteUrl() ? new URL(getSiteUrl()!) : undefined,
  robots: getSiteUrl()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  description:
    "Портфолио Artem (Artik-HP): приложения для Windows и Android, Telegram-боты, AI-интеграции и веб. Проекты, загрузки, навыки и резюме.",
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
        {/* No server-side auth() call here on purpose: reading the session
            server-side in the root layout would taint every page under it
            as dynamic, pulling all ~20 static marketing pages into
            per-request rendering for a feature only the header/profile need.
            SessionProvider fetches /api/auth/session client-side instead —
            the marketing site stays fully static; the cost is a brief flash
            of "Войти" before it flips to the account menu on return visits. */}
        <SessionProvider>
          <CursorGlow />
          <MotionFX />
          {children}
          <CommandPalette />
          <ChatWidget />
        </SessionProvider>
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
