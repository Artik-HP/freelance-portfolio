import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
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
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await db.query.users.findFirst({
          where: eq(users.email, parsed.data.email),
        });
        // Same `null` for "no such user" and "wrong password" — the caller
        // (loginAction) always shows one generic "Неверный email или
        // пароль" either way, so this never confirms whether an email is
        // registered.
        if (!user) return null;
        if (!(await compare(parsed.data.password, user.passwordHash))) return null;

        return user;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
} satisfies NextAuthConfig;
