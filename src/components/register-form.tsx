"use client";

import { useActionState } from "react";
import { registerAction, type AuthActionState } from "@/lib/actions/auth";
import { useLocale } from "@/components/locale-link";
import { authCopy } from "@/content/i18n/auth";

export function RegisterForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, action, pending] = useActionState<AuthActionState, FormData>(registerAction, undefined);
  const locale = useLocale();
  const t = authCopy[locale].form;

  return (
    <form action={action} className="auth-form" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <input type="hidden" name="locale" value={locale} />

      <label>
        {t.username}
        <input type="text" name="username" autoComplete="username" minLength={3} maxLength={30} required />
      </label>
      {state?.errors?.username && <p className="field-error">{state.errors.username[0]}</p>}

      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      {state?.errors?.email && <p className="field-error">{state.errors.email[0]}</p>}

      <label>
        {t.password}
        <input type="password" name="password" autoComplete="new-password" minLength={8} required />
      </label>
      {state?.errors?.password && (
        <ul className="field-error">
          {state.errors.password.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      <label>
        {t.confirm}
        <input type="password" name="confirmPassword" autoComplete="new-password" required />
      </label>
      {state?.errors?.confirmPassword && (
        <p className="field-error">{state.errors.confirmPassword[0]}</p>
      )}

      {state?.message && <p className="field-error">{state.message}</p>}

      <button type="submit" className="button auth-submit" disabled={pending}>
        {pending ? t.creating : t.create}
      </button>
    </form>
  );
}
