import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import PrintButton from "@/components/print-button";
import { resumeIcons } from "@/components/resume-icons";
import { getPortfolioProjects } from "@/content/portfolio";
import { profile, profileText, experience, resumeSkillGroups } from "@/content/profile";
import { resumeCopy } from "@/content/pages/resume";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/resume">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = resumeCopy[locale];
  return pageMetadata(locale, "/resume", { title: t.metaTitle, description: t.metaDescription });
}

export default async function Resume({ params }: PageProps<"/[lang]/resume">) {
  const locale = await getLocale(params);
  const t = resumeCopy[locale];
  const me = profileText[locale];
  return (
    <>
      <Header />
      <main data-page="resume" className="resume section">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{me.name}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>

        <Reveal>
          <section>
            <h2>{t.about}</h2>
            <p>{me.about}</p>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>{t.skills}</h2>
            <div className="resume-skill-grid">
              {resumeSkillGroups[locale].map((group) => {
                const Icon = resumeIcons[group.icon];
                return (
                  <div className="resume-skill-card" key={group.title}>
                    <div className="resume-skill-card-icon">
                      <Icon />
                    </div>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>{t.path}</h2>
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
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>{t.projects}</h2>
            <div className="resume-projects-grid">
              {getPortfolioProjects(locale).map(({ slug, name, description }) => (
                <article className="resume-project-card" key={slug}>
                  <h3><Link href={"/projects#" + slug}>{name} ↗</Link></h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal className="resume-meta-row">
          <section>
            <h2>{t.languages}</h2>
            <p>{me.languages}</p>
          </section>
          <section>
            <h2>{t.contacts}</h2>
            {profile.email && (
              <p>
                <a href={"mailto:" + profile.email}>{profile.email}</a>
              </p>
            )}
            {profile.phone && (
              <p>
                <a href={"tel:" + profile.phone.replace(/\s+/g, "")}>{profile.phone}</a>
              </p>
            )}
            <div className="social-links">
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub: Artik-HP
                </a>
              )}
              {profile.freelance && (
                <a href={profile.freelance} target="_blank" rel="noopener noreferrer">
                  Freelancehunt: ArtikXXX
                </a>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal className="resume-download no-print">
          <h2>{t.saveTitle}</h2>
          <p>{t.saveText}</p>
          <PrintButton>{t.print}</PrintButton>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
