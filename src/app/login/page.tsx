import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Header, Footer } from "@/components/header";
import { LoginForm } from "@/components/login-form";

export const metadata = {
  title: "Войти",
  description: "Вход в аккаунт по email и паролю.",
};

function safeCallbackUrl(value: string | string[] | undefined): string {
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/profile";
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(params.callbackUrl);

  const session = await auth();
  if (session?.user) {
    redirect(callbackUrl);
  }

  return (
    <>
      <Header />
      <main data-page="login" className="case section auth-page">
        <div className="auth-card">
          <h1>Войти в аккаунт</h1>
          <LoginForm callbackUrl={callbackUrl} />
          <p className="auth-switch">
            Нет аккаунта? <Link href="/register">Зарегистрироваться</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
