import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { tools, profile } from "@/content/profile";

export const metadata = {
  title: "Инструменты",
  description: "Технологии и инструменты, которые использую в разработке.",
};

export default function Tools() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro dot-grid">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">СТЕК</p>
          <h1>Инструменты</h1>
          <p className="lead">
            То, чем действительно пользуюсь в работе — без списка «для галочки».
          </p>
        </Reveal>
        <Reveal className="tools-grid">
          {tools.map((group) => (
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
        <Reveal className="actions services-cta">
          <a
            className="button"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Пример в деле на GitHub ↗
          </a>
          <Link className="plain-link" href="/resume">
            Смотреть резюме ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
