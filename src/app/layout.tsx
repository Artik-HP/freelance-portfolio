import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";
import CommandPalette from "@/components/command-palette";
import ChatWidget from "@/components/chat-widget";
import CursorGlow from "@/components/cursor-glow";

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
        {children}
        <CommandPalette />
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
