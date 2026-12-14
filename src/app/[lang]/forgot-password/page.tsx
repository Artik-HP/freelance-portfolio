import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import { authCopy } from "@/content/i18n/auth";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/forgot-password">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = authCopy[locale].forgot;
  return pageMetadata(locale, "/forgot-password", { title: t.metaTitle, description: t.metaDescription });
}

export default async function ForgotPasswordPage({ params }: PageProps<"/[lang]/forgot-password">) {
  const locale = await getLocale(params);
  const t = authCopy[locale].forgot;
  return (
    <>
      <Header />
      <main data-page="forgot-password" className="case section auth-page">
        <div className="auth-card">
          <h1>{t.title}</h1>
          <p>
            {t.text} <Link href="/order#contacts">{t.contacts}</Link> {t.after}
          </p>
          <p className="auth-switch">
            <Link href="/login">{t.back}</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
