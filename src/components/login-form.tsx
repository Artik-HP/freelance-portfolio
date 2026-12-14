"use client";

import { useActionState } from "react";
import Link, { useLocale } from "@/components/locale-link";
import { authCopy } from "@/content/i18n/auth";
import { loginAction, type AuthActionState } from "@/lib/actions/auth";

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, action, pending] = useActionState<AuthActionState, FormData>(loginAction, undefined);
  const locale = useLocale();
  const t = authCopy[locale].form;

  return (
    <form action={action} className="auth-form" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <input type="hidden" name="locale" value={locale} />

      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      {state?.errors?.email && <p className="field-error">{state.errors.email[0]}</p>}

      <label>
        {t.password}
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {state?.errors?.password && <p className="field-error">{state.errors.password[0]}</p>}

      {state?.message && <p className="field-error">{state.message}</p>}

      <button type="submit" className="button auth-submit" disabled={pending}>
        {pending ? t.signingIn : t.signIn}
      </button>

      <Link href="/forgot-password" className="plain-link auth-forgot">
        {t.forgot}
      </Link>
    </form>
  );
}
