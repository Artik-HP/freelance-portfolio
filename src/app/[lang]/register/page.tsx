import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Header, Footer } from "@/components/header";
import { RegisterForm } from "@/components/register-form";
import { authCopy } from "@/content/i18n/auth";
import { localizeHref, type Locale } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/register">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = authCopy[locale].register;
  return pageMetadata(locale, "/register", { title: t.metaTitle, description: t.metaDescription });
}

function safeCallbackUrl(value: string | string[] | undefined, locale: Locale): string {
  if (typeof value === "string" && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return localizeHref("/profile", locale);
}

export default async function RegisterPage({ params, searchParams }: PageProps<"/[lang]/register">) {
  const locale = await getLocale(params);
  const t = authCopy[locale].register;
  const query = await searchParams;
  const callbackUrl = safeCallbackUrl(query.callbackUrl, locale);

  const session = await auth();
  if (session?.user) {
    redirect(callbackUrl);
  }

  return (
    <>
      <Header />
      <main data-page="register" className="case section auth-page">
        <div className="auth-card">
          <h1>{t.title}</h1>
          <RegisterForm callbackUrl={callbackUrl} />
          <p className="auth-switch">
            {t.hasAccount} <Link href="/login">{t.login}</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
