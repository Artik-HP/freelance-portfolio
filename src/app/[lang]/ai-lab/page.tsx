import type { Metadata } from "next";
import { labCopy } from "@/content/pages/lab";
import { getLocale, pageMetadata } from "@/i18n/server";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";

export async function generateMetadata({ params }: PageProps<"/[lang]/ai-lab">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = labCopy[locale].aiLab;
  return pageMetadata(locale, "/ai-lab", { title: t.metaTitle, description: t.metaDescription });
}

export default async function AiLab({ params }: PageProps<"/[lang]/ai-lab">) {
  const locale = await getLocale(params);
  const t = labCopy[locale].aiLab;
  return (
    <>
      <Header />
      <main data-page="ai-lab" className="case section page-intro dot-grid">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <p>{t.intro}</p>
          </Reveal>
          <Reveal>
            <h2>{t.loopTitle}</h2>
            <ol className="process-detail">
              {t.loop.map(([title, text], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <h2>{t.chatTitle}</h2>
            <p>
              {t.chatBefore}{" "}
              <a
                href="https://openrouter.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenRouter
              </a>
              {t.chatAfter}
            </p>
          </Reveal>
        </div>
        <Reveal className="actions services-cta">
          <Link className="button" href="/code">
            {t.code}
          </Link>
          <Link className="plain-link" href="/playground">
            {t.playground}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
