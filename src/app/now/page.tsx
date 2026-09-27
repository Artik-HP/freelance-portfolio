import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { now } from "@/content/profile";

export const metadata = {
  title: "Сейчас",
  description: "Чем занят прямо сейчас и что изучаю.",
};

export default function Now() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">/NOW</p>
          <h1>Чем занят сейчас</h1>
          <p className="lead">
            Короткая страница о текущем фокусе — не резюме, а срез того, чем
            занят прямо сейчас.
          </p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <h2>В работе</h2>
            <p>{now.focus}</p>
          </Reveal>
          <Reveal>
            <h2>Изучаю</h2>
            <p>{now.learning}</p>
          </Reveal>
          <Reveal>
            <p className="muted">{now.updated}</p>
          </Reveal>
          <Reveal className="actions">
            <Link className="button" href="/experience">
              Как я к этому пришёл ↗
            </Link>
            <Link className="plain-link" href="/contact">
              Связаться ↗
            </Link>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
