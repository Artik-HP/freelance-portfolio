"use server";

import { hash } from "bcrypt-ts";
import { eq } from "drizzle-orm";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { loginSchema, registerSchema } from "@/lib/validation/auth";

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

function safeCallbackUrl(formData: FormData): string {
  const value = formData.get("callbackUrl");
  // Only ever redirect to a same-app relative path — never follow a
  // callbackUrl pointing at another host (open-redirect prevention).
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/profile";
}

export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse({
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
    return { errors: { username: ["Такой ник уже занят."] } };
  }
  if (existingEmail) {
    return { errors: { email: ["Email уже зарегистрирован."] } };
  }

  const passwordHash = await hash(password, 12);

  try {
    await db.insert(users).values({ username, email, passwordHash });
  } catch (error) {
    if (isUniqueViolation(error)) {
      const constraint = (error as { constraint?: string }).constraint ?? "";
      if (constraint.includes("username")) {
        return { errors: { username: ["Такой ник уже занят."] } };
      }
      return { errors: { email: ["Email уже зарегистрирован."] } };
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
      return { message: "Аккаунт создан, но войти автоматически не удалось. Войдите вручную." };
    }
    throw error;
  }
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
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
      return { message: "Неверный email или пароль." };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
