import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/auth";
import { defaultLocale, localizeHref, splitLocale } from "@/i18n/config";

// Next.js 16 renamed middleware.ts to proxy.ts (see
// node_modules/next/dist/docs/.../proxy.md). It does two small jobs:
//
// 1. A typed /ru/… address is redirected to the same page without the prefix,
//    so each Russian page has exactly one public URL. (The other direction —
//    serving /projects from src/app/[lang] as /ru/projects — is an internal
//    rewrite in next.config.ts, not here: a rewrite returned from the proxy is
//    an absolute URL, and NextURL turns 127.0.0.1 into "localhost", so on a
//    server bound to 127.0.0.1 Next took it for another site and proxied the
//    request back to itself — an endless /about ⇄ /ru/about loop.)
// 2. An *optimistic* cookie-only check for /profile in any language
//    (redirect users away before the page even renders), wrapped in Auth.js's
//    documented auth() pattern. /profile also re-checks the session itself
//    server-side, since Proxy alone is not meant to be the only line of
//    defense.
//
// The matcher keeps the proxy off every other page, so static pages are not
// touched by Auth.js (no session cookies on them).

const guardProfile = auth((req) => {
  if (!req.auth) {
    const { locale } = splitLocale(req.nextUrl.pathname);
    const loginUrl = new URL(localizeHref("/login", locale), req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
});

export default function proxy(req: NextRequest) {
  const { locale, path, prefixed } = splitLocale(req.nextUrl.pathname);

  if (prefixed && locale === defaultLocale) {
    const url = req.nextUrl.clone();
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }

  if (path === "/profile" || path.startsWith("/profile/")) {
    // auth() types its wrapper as a route handler; the context is unused here.
    return guardProfile(req, { params: Promise.resolve({}) });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/ru", "/ru/:path*", "/profile/:path*", "/uk/profile/:path*", "/en/profile/:path*"],
};
