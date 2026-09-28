import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Header, Footer } from "@/components/header";
import { RegisterForm } from "@/components/register-form";
import { OAuthButtons } from "@/components/oauth-buttons";
import { mapOAuthError } from "@/lib/oauth-errors";

export const metadata = {
  title: "Регистрация",
  description: "Создать аккаунт по email и паролю или через Google и GitHub.",
};

function safeCallbackUrl(value: string | string[] | undefined): string {
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/profile";
}

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(params.callbackUrl);

  const session = await auth();
  if (session?.user) {
    redirect(callbackUrl);
  }

  const errorParam = typeof params.error === "string" ? params.error : undefined;
  const oauthErrorMessage = mapOAuthError(errorParam);

  return (
    <>
      <Header />
      <main data-page="register" className="case section auth-page">
        <div className="auth-card">
          <h1>Создать аккаунт</h1>
          {oauthErrorMessage && <p className="field-error auth-top-error">{oauthErrorMessage}</p>}
          <RegisterForm callbackUrl={callbackUrl} />
          <p className="auth-switch">
            Уже есть аккаунт? <Link href="/login">Войти</Link>
          </p>
          <div className="auth-divider">
            <span>или продолжить через</span>
          </div>
          <OAuthButtons callbackUrl={callbackUrl} />
        </div>
      </main>
      <Footer />
    </>
  );
}
