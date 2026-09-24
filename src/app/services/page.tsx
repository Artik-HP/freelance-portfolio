import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { services, projects } from "@/content/profile";

export const metadata = {
  title: "Услуги",
  description:
    "Лендинги и сайты услуг, каталоги и интерфейсы, доработка существующих сайтов.",
};

export default function Services() {
  return (
    <>
      <Header />
      <main className="section page-intro">
        <Reveal>
          <p className="eyebrow">ЧЕМ МОГУ ПОМОЧЬ</p>
          <h1>Услуги</h1>
          <p className="lead">
            Три направления работы — от первой страницы до рабочего
            инструмента с данными.
          </p>
        </Reveal>
        <Reveal className="service-detail-grid">
          {services.map((s) => {
            const related = projects.find((p) => p.slug === s.relatedProject);
            return (
              <div className="service-card" key={s.number}>
                <span>{s.number}</span>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
                <p>{s.details}</p>
                {related && (
                  <Link className="plain-link" href={"/demos/" + related.slug}>
                    Похожий пример: {related.title} ↗
                  </Link>
                )}
              </div>
            );
          })}
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/process">
            Как проходит работа ↗
          </Link>
          <Link className="plain-link" href="/contact">
            Обсудить задачу ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
