import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Header, Footer } from "@/components/header";
import { RegisterForm } from "@/components/register-form";

export const metadata = {
  title: "Регистрация",
  description: "Создать аккаунт по email и паролю.",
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

  return (
    <>
      <Header />
      <main data-page="register" className="case section auth-page">
        <div className="auth-card">
          <h1>Создать аккаунт</h1>
          <RegisterForm callbackUrl={callbackUrl} />
          <p className="auth-switch">
            Уже есть аккаунт? <Link href="/login">Войти</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
