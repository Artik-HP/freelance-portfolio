import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { process } from "@/content/profile";

export const metadata = {
  title: "Процесс работы",
  description:
    "Как проходит работа над сайтом: от обсуждения задачи до публикации.",
};

export default function Process() {
  return (
    <>
      <Header />
      <main data-section="portfolio" className="case section page-intro">
        <Reveal>
          <p className="eyebrow">КАК ЭТО РАБОТАЕТ</p>
          <h1>Процесс работы</h1>
          <p className="lead">
            Три этапа — без скрытых шагов и неожиданностей на финише.
          </p>
        </Reveal>
        <Reveal>
          <ol className="process-detail">
            {process.map((step, i) => (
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
          <Link className="button" href="/contact">
            Обсудить проект ↗
          </Link>
          <Link className="plain-link" href="/services">
            Смотреть услуги ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
