import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { automation as automationByLocale, automationSkills } from "@/content/profile";
import { simpleCopy } from "@/content/pages/simple";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/automation">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].automation;
  return pageMetadata(locale, "/automation", { title: t.metaTitle, description: t.metaDescription });
}

export default async function Automation({ params }: PageProps<"/[lang]/automation">) {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].automation;
  const automation = automationByLocale[locale];
  return (
    <>
      <Header />
      <main data-page="automation" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{automation.intro}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <p>{automation.practice}</p>
          </Reveal>
          <Reveal className="tools-grid">
            {automationSkills[locale].map((group) => (
              <div className="tool-group" key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
          <Reveal>
            <p>
              {automation.interest} {t.aiTools}{" "}
              <Link href="/ai-lab">AI Lab</Link>.
            </p>
          </Reveal>
        </div>
        <Reveal className="actions services-cta">
          <Link className="button" href="/skills">
            {t.skills}
          </Link>
          <Link className="plain-link" href="/skills#tools">
            {t.tools}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
