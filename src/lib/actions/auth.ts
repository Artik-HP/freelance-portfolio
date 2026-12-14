"use server";

import { hash } from "bcrypt-ts";
import { eq } from "drizzle-orm";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { authSchemas } from "@/lib/validation/auth";
import { authCopy } from "@/content/i18n/auth";
import { defaultLocale, isLocale, localizeHref, type Locale } from "@/i18n/config";

// Postgres unique_violation — see https://www.postgresql.org/docs/current/errcodes-appendix.html
function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "23505"
  );
}

export type AuthActionState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;

/** Language of the page the form was sent from (a hidden field). */
function formLocale(formData: FormData): Locale {
  const value = formData.get("locale");
  return isLocale(value) ? value : defaultLocale;
}

function safeCallbackUrl(formData: FormData): string {
  const value = formData.get("callbackUrl");
  // Only ever redirect to a same-app relative path — never follow a
  // callbackUrl pointing at another host (open-redirect prevention).
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return localizeHref("/profile", formLocale(formData));
}

export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = formLocale(formData);
  const m = authCopy[locale].errors;
  const parsed = authSchemas(locale).registerSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const { username, email, password } = parsed.data;

  const [existingUsername, existingEmail] = await Promise.all([
    db.query.users.findFirst({ where: eq(users.username, username), columns: { id: true } }),
    db.query.users.findFirst({ where: eq(users.email, email), columns: { id: true } }),
  ]);
  if (existingUsername) {
    return { errors: { username: [m.usernameTaken] } };
  }
  if (existingEmail) {
    return { errors: { email: [m.emailTaken] } };
  }

  const passwordHash = await hash(password, 12);

  try {
    await db.insert(users).values({ username, email, passwordHash });
  } catch (error) {
    if (isUniqueViolation(error)) {
      const constraint = (error as { constraint?: string }).constraint ?? "";
      if (constraint.includes("username")) {
        return { errors: { username: [m.usernameTaken] } };
      }
      return { errors: { email: [m.emailTaken] } };
    }
    throw error;
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: safeCallbackUrl(formData),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { message: m.autoLoginFailed };
    }
    throw error;
  }
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = formLocale(formData);
  const parsed = authSchemas(locale).loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  try {
    await signIn("credentials", {
      ...parsed.data,
      redirectTo: safeCallbackUrl(formData),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { message: authCopy[locale].errors.invalidCredentials };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
