import * as z from "zod";
import { authCopy } from "@/content/i18n/auth";
import type { Locale } from "@/i18n/config";

// Single source of truth for register/login rules — imported by both the
// Server Actions (src/lib/actions/auth.ts) and the Credentials provider's
// authorize() (src/auth.config.ts), so a request that reaches the provider
// directly (bypassing the form/action) still gets the same validation.
//
// The rules are the same in every language; only the messages differ
// (src/content/i18n/auth.ts). The forms validate with the visitor's language,
// authorize() with the default one — its messages are never shown.

function schemas(locale: Locale) {
  const m = authCopy[locale].errors;

  const usernameSchema = z
    .string(m.usernameRequired)
    .trim()
    .min(3, m.usernameShort)
    .max(30, m.usernameLong)
    .regex(/^[a-zA-Z0-9_]+$/, m.usernameChars);

  const emailSchema = z.email({ error: m.email }).trim();

  const passwordSchema = z
    .string(m.passwordRequired)
    .min(8, m.passwordShort)
    .regex(/\p{L}/u, m.passwordLetter)
    .regex(/[0-9]/, m.passwordDigit);

  const registerSchema = z
    .object({
      username: usernameSchema,
      email: emailSchema,
      password: passwordSchema,
      confirmPassword: z.string(m.confirmRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      error: m.mismatch,
      path: ["confirmPassword"],
    });

  const loginSchema = z.object({
    email: emailSchema,
    password: z.string(m.passwordRequired),
  });

  return { usernameSchema, emailSchema, passwordSchema, registerSchema, loginSchema };
}

const cache = new Map<Locale, ReturnType<typeof schemas>>();

/** The auth schemas with messages in the given language. */
export function authSchemas(locale: Locale) {
  let found = cache.get(locale);
  if (!found) {
    found = schemas(locale);
    cache.set(locale, found);
  }
  return found;
}

export const { usernameSchema, emailSchema, passwordSchema, registerSchema, loginSchema } = authSchemas("ru");

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
