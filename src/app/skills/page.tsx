import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { skills } from "@/content/profile";

export const metadata = {
  title: "Навыки",
  description: "Матрица навыков: frontend, практики и работа с данными на клиенте.",
};

export default function Skills() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">МАТРИЦА НАВЫКОВ</p>
          <h1>Навыки</h1>
          <p className="lead">
            Без процентов вроде «React 91%» — реальные категории того, что
            умею применять на практике.
          </p>
        </Reveal>
        <Reveal className="tools-grid">
          {skills.map((group) => (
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
          <Link className="button" href="/stack">
            Карта стека ↗
          </Link>
          <Link className="plain-link" href="/code">
            Смотреть код ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
