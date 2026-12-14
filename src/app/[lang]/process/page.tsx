import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { process } from "@/content/profile";
import { simpleCopy } from "@/content/pages/simple";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/process">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].process;
  return pageMetadata(locale, "/process", { title: t.metaTitle, description: t.metaDescription });
}

export default async function Process({ params }: PageProps<"/[lang]/process">) {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].process;
  return (
    <>
      <Header />
      <main data-page="process" className="case section page-intro">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <Reveal>
          <ol className="process-detail">
            {process[locale].map((step, i) => (
              <li key={step.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.details}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/order">
            {t.discuss}
          </Link>
          <Link className="plain-link" href="/services">
            {t.services}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
