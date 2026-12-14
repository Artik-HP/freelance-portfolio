import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import { profile } from "@/content/profile";
import { privacyCopy } from "@/content/pages/privacy";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = privacyCopy[locale];
  return pageMetadata(locale, "/privacy", { title: t.metaTitle, description: t.metaDescription });
}

const withEmail = (text: string) => text.replaceAll("{email}", profile.email);

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const locale = await getLocale(params);
  const t = privacyCopy[locale];
  return (
    <>
      <Header />
      <main data-page="privacy" className="case section">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <div className="legal">
          <h2>{t.notTitle}</h2>
          <ul>
            {t.not.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {t.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{withEmail(p)}</p>
              ))}
            </section>
          ))}
          <h2>{t.questionsTitle}</h2>
          <p>
            {withEmail(t.questions)}{" "}
            <Link className="plain-link" href="/order#contacts">
              {t.contactsLink}
            </Link>
            .
          </p>
          <p className="muted">{t.updated}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
