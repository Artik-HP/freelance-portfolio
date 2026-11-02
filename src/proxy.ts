import { NextResponse } from "next/server";
import { auth } from "@/auth";

// Next.js 16 renamed middleware.ts to proxy.ts (see
// node_modules/next/dist/docs/.../proxy.md) — this wraps Auth.js's own
// documented "wrap your own middleware with auth()" pattern, just exported
// under the new name. Scoped to /profile and /admin: this is an *optimistic*
// cookie-only check (redirect users away before the page even renders);
// Protected pages also re-check the session itself server-side, since Proxy alone
// is not meant to be the only line of defense.
export default auth((req) => {
  if (!req.auth) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  if (req.nextUrl.pathname.startsWith("/admin") && req.auth.user.role !== "admin") {
    return NextResponse.redirect(new URL("/profile", req.nextUrl.origin));
  }
});

export const config = {
  matcher: ["/profile/:path*", "/admin/:path*"],
};
