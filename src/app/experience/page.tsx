import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { experience, profile } from "@/content/profile";

export const metadata = {
  title: "Опыт",
  description:
    "Путь без придуманных работодателей и дат — реальные этапы практики и построенные проекты.",
};

export default function Experience() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">КАК Я К ЭТОМУ ПРИШЁЛ</p>
          <h1>Опыт</h1>
          <p className="lead">
            Без выдуманных компаний и дат — только то, что реально сделано и
            проверено.
          </p>
        </Reveal>
        <Reveal>
          <ol className="process-detail">
            {experience.map((item, i) => (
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
        <Reveal className="actions services-cta">
          <a
            className="button"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Реальные проекты на GitHub ↗
          </a>
          <Link className="plain-link" href="/resume">
            Резюме целиком ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
