import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { experience, now, profile, profileText } from "@/content/profile";
import { aboutCopy } from "@/content/pages/about";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = aboutCopy[locale];
  return pageMetadata(locale, "/about", { title: t.metaTitle, description: t.metaDescription });
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const locale = await getLocale(params);
  const t = aboutCopy[locale];
  const p = profileText[locale];
  const current = now[locale];
  return (
    <>
      <Header />
      <main data-page="about" className="case section page-intro page-about">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.hello(p.name)}</h1>
          <p className="lead">{p.title}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <h2>{t.whatTitle}</h2>
            <p>{p.about}</p>
          </Reveal>
          <Reveal>
            <h2>{t.skillsTitle}</h2>
            <p>{p.skills}</p>
            <Link className="plain-link" href="/skills">
              {t.skillsLink}
            </Link>
          </Reveal>
          <Reveal>
            <h2>{t.languagesTitle}</h2>
            <p>{p.languages}</p>
          </Reveal>

          {/* Formerly /experience */}
          <Reveal>
            <h2 id="path">{t.pathTitle}</h2>
            <p>{t.pathLead}</p>
            <ol className="process-detail">
              {experience[locale].map((item, i) => (
                <li key={item.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.details}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Formerly /now */}
          <Reveal>
            <h2 id="now">{t.nowTitle}</h2>
            <h3>{t.nowWork}</h3>
            <p>{current.focus}</p>
            <h3>{t.nowLearning}</h3>
            <p>{current.learning}</p>
            <p className="muted">{current.updated}</p>
          </Reveal>

          <Reveal className="actions">
            <Link className="button" href="/resume">
              {t.resume}
            </Link>
            <a className="plain-link" href={profile.github} target="_blank" rel="noopener noreferrer">
              {t.github}
            </a>
            <Link className="plain-link" href="/order">
              {t.contact}
            </Link>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
