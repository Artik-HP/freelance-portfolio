import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { compare } from "bcrypt-ts";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { loginSchema } from "@/lib/validation/auth";

export default {
  // Auth.js rejects requests whose Host header it doesn't recognize
  // ("UntrustedHost") unless the platform sets VERCEL (which auto-trusts it)
  // or this is set. Needed for local dev (localhost:3000) and the Playwright
  // test server (127.0.0.1:3100); harmless on Vercel, which already sits
  // behind its own edge network validating the incoming Host.
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await db.query.users.findFirst({
          where: eq(users.email, parsed.data.email),
        });
        // Same `null` for "no such user", "OAuth-only account" and "wrong
        // password" — the caller (loginAction) always shows one generic
        // "Неверный email или пароль" either way, so this never confirms
        // whether an email is registered.
        if (!user?.passwordHash) return null;
        if (!(await compare(parsed.data.password, user.passwordHash))) return null;

        return user;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  // A Credentials provider always issues a JWT session cookie regardless of
  // the configured strategy (see @auth/core's oauth/credentials callback
  // handler — it never calls the adapter's createSession for
  // provider.type === "credentials"). Configuring `session: {strategy:
  // "database"}` alongside Credentials would silently break: OAuth sign-ins
  // would get a real DB session, but a credentials login's JWT cookie would
  // fail the database session lookup on the very next request and look
  // logged out. JWT strategy works uniformly for both, so that's the only
  // combination that's actually correct. The Drizzle adapter is still used
  // for user/account persistence (OAuth sign-ups, account linking) even
  // though its session methods go unused.
  session: {
    strategy: "jwt",
  },
} satisfies NextAuthConfig;
