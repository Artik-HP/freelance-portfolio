import { NextResponse } from "next/server";
import { auth } from "@/auth";

// Next.js 16 renamed middleware.ts to proxy.ts (see
// node_modules/next/dist/docs/.../proxy.md) — this wraps Auth.js's own
// documented "wrap your own middleware with auth()" pattern, just exported
// under the new name. Scoped to /profile only: this is an *optimistic*
// cookie-only check (redirect users away before the page even renders);
// /profile also re-checks the session itself server-side, since Proxy alone
// is not meant to be the only line of defense.
export default auth((req) => {
  if (!req.auth) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
});

export const config = {
  matcher: ["/profile/:path*"],
};
