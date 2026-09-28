"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type AuthActionState } from "@/lib/actions/auth";

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, action, pending] = useActionState<AuthActionState, FormData>(loginAction, undefined);

  return (
    <form action={action} className="auth-form" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      {state?.errors?.email && <p className="field-error">{state.errors.email[0]}</p>}

      <label>
        Пароль
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {state?.errors?.password && <p className="field-error">{state.errors.password[0]}</p>}

      {state?.message && <p className="field-error">{state.message}</p>}

      <button type="submit" className="button auth-submit" disabled={pending}>
        {pending ? "Входим…" : "Войти"}
      </button>

      <Link href="/forgot-password" className="plain-link auth-forgot">
        Забыли пароль?
      </Link>
    </form>
  );
}
