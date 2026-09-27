import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import CommandPalette from "@/components/command-palette";
import ChatWidget from "@/components/chat-widget";
import CursorGlow from "@/components/cursor-glow";
import MotionFX from "@/components/motion-fx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
