import * as z from "zod";

// Single source of truth for register/login rules — imported by both the
// Server Actions (src/lib/actions/auth.ts) and the Credentials provider's
// authorize() (src/auth.config.ts), so a request that reaches the provider
// directly (bypassing the form/action) still gets the same validation.

export const usernameSchema = z
  .string("Введите никнейм.")
  .trim()
  .min(3, "Никнейм должен быть не короче 3 символов.")
  .max(30, "Никнейм должен быть не длиннее 30 символов.")
  .regex(/^[a-zA-Z0-9_]+$/, "Никнейм может содержать только латинские буквы, цифры и подчёркивание.");

export const emailSchema = z.email({ error: "Некорректный email." }).trim();

export const passwordSchema = z
  .string("Введите пароль.")
  .min(8, "Пароль слишком короткий. Минимум 8 символов.")
  .regex(/\p{L}/u, "Пароль должен содержать хотя бы одну букву.")
  .regex(/[0-9]/, "Пароль должен содержать хотя бы одну цифру.");

export const registerSchema = z
  .object({
    username: usernameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string("Повторите пароль."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Пароли не совпадают.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string("Введите пароль."),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
