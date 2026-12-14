import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import "./portfolio.css";
import { fontVariables } from "./fonts";
import { ui } from "@/content/i18n/ui";
import { getSiteUrl } from "@/lib/site";
import { getLocale, localeParams } from "@/i18n/server";
import CommandPalette from "@/components/command-palette";
import ChatWidget from "@/components/chat-widget";
import CursorGlow from "@/components/cursor-glow";
import MotionFX from "@/components/motion-fx";

// Per-page typefaces are declared in ./fonts.ts (see the table there).

// The root layout sits under [lang] (see src/i18n/config.ts): every page is
// generated for ru, uk and en, and an unknown language segment is a 404.
export const generateStaticParams = localeParams;
export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const t = ui[await getLocale(params)];
  return {
    title: {
      default: t.meta.defaultTitle,
      template: `%s | ${t.owner.name}`,
    },
    metadataBase: getSiteUrl() ? new URL(getSiteUrl()!) : undefined,
    robots: getSiteUrl()
      ? { index: true, follow: true }
      : { index: false, follow: false },
    description: t.meta.description,
    icons: { icon: "/icon.svg" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = await getLocale(params);
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontVariables} h-full antialiased`}
    >
      {/* Extensions such as LanguageTool can add attributes before hydration. */}
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {/* No server-side auth() call here on purpose: reading the session
            server-side in the root layout would taint every page under it
            as dynamic, pulling all the static marketing pages into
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
