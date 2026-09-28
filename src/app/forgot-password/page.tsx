import Link from "next/link";
import { Header, Footer } from "@/components/header";

export const metadata = {
  title: "Восстановление пароля",
  description: "Восстановление пароля пока не реализовано.",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <Header />
      <main data-page="forgot-password" className="case section auth-page">
        <div className="auth-card">
          <h1>Забыли пароль?</h1>
          <p>
            Восстановление пароля по email на этом этапе не реализовано — на сайте нет
            инфраструктуры для отправки писем. Напишите на почту через страницу{" "}
            <Link href="/contact">«Связаться»</Link> — восстановим доступ вручную.
          </p>
          <p className="auth-switch">
            <Link href="/login">Вернуться ко входу</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
