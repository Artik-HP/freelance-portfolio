import { Fragment } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import SkillsExplorer from "@/components/skills-explorer";
import { projectOrder, skillAreas, skillItems, skillProjects } from "@/content/skills";

export const metadata = {
  title: "Навыки",
  description:
    "Навыки в деле: где каждый навык реально применён — конкретные задачи в открытых проектах на GitHub и в коде этого сайта.",
};

export default function Skills() {
  const usedIn = (id: (typeof projectOrder)[number]) =>
    skillItems.filter((s) => s.evidence.some((e) => e.project === id)).length;

  return (
    <>
      <Header />
      <main data-page="skills" className="case section page-intro skills-page">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">НАВЫКИ В ДЕЛЕ</p>
          <h1>Навыки</h1>
          <p className="lead">
            Список технологий уже есть в резюме. Здесь другое: где каждый навык
            реально применён — что именно сделано и в каком открытом проекте
            это можно проверить. Без процентов и «уровней»: ссылки на код там,
            где он есть, и честная пометка «Практика без кода» там, где
            публичного подтверждения нет (настройка серверов, туннелей и DNS
            кода почти не оставляет).
          </p>
        </Reveal>

        <div className="stack">
          <Reveal className="skill-sources">
            {projectOrder.map((id) => {
              const p = skillProjects[id];
              const inner = (
                <>
                  <span className="skill-source-top">
                    <i className={"skill-dot skill-dot-" + id} aria-hidden="true" />
                    {p.url ? "GitHub ↗" : "без репозитория"}
                  </span>
                  <strong>{p.title}</strong>
                  <span className="skill-source-stack">{p.stack}</span>
                  <span className="skill-source-count">
                    {p.url ? "Навыков подтверждено" : "Навыков заявлено"}: <b>{usedIn(id)}</b>
                  </span>
                </>
              );
              return p.url ? (
                <a
                  key={id}
                  className={"skill-source skill-source-" + id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {inner}
                </a>
              ) : (
                <div key={id} className={"skill-source skill-source-" + id}>
                  {inner}
                </div>
              );
            })}
          </Reveal>

          <Reveal>
            <h2>Навык → где применён</h2>
            <p className="skills-intro">
              Выберите область или проект: с выбранным проектом видно, что
              именно в нём сделано.
            </p>
            <SkillsExplorer />
          </Reveal>

          <Reveal>
            <h2>Матрица: навык × проект</h2>
            <p className="skills-intro">
              Точка — навык применён в проекте. Видно, что пересекается, а что
              встречается только в одном месте.
            </p>
            <div
              className="skill-matrix-wrap"
              role="region"
              aria-label="Таблица: какие навыки в каких проектах применены"
              tabIndex={0}
            >
              <table className="skill-matrix">
                <thead>
                  <tr>
                    <th scope="col">Навык</th>
                    {projectOrder.map((id) => (
                      <th scope="col" key={id}>
                        <i className={"skill-dot skill-dot-" + id} aria-hidden="true" />
                        {skillProjects[id].short}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {skillAreas.map((area) => (
                    <Fragment key={area.id}>
                      <tr className="skill-matrix-group">
                        <th scope="rowgroup" colSpan={projectOrder.length + 1}>
                          {area.title}
                        </th>
                      </tr>
                      {skillItems
                        .filter((s) => s.area === area.id)
                        .map((s) => (
                          <tr key={s.title}>
                            <th scope="row">{s.title}</th>
                            {projectOrder.map((id) => (
                              <td key={id}>
                                {s.evidence.some((e) => e.project === id) ? (
                                  <span
                                    className={"skill-dot skill-dot-" + id}
                                    role="img"
                                    aria-label={
                                      skillProjects[id].url
                                        ? "применён в " + skillProjects[id].title
                                        : "заявлено владельцем, без публичного кода"
                                    }
                                  />
                                ) : (
                                  <span className="sr-only">нет</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal>
            <h2>Что стоит в package.json</h2>
            <p className="skills-intro">
              Зависимости каждого проекта — ровно то, что подключено в коде, а
              не список «для резюме».
            </p>
            <div className="tools-grid">
              {/* the "practice" source has no repository, so no dependency list */}
              {projectOrder.filter((id) => skillProjects[id].packages.length > 0).map((id) => (
                <div className="tool-group" key={id}>
                  <h3>
                    <i className={"skill-dot skill-dot-" + id} aria-hidden="true" />{" "}
                    {skillProjects[id].title}
                  </h3>
                  <ul>
                    {skillProjects[id].packages.map((pkg) => (
                      <li key={pkg}>{pkg}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="actions services-cta">
          <Link className="button" href="/resume">
            Резюме целиком ↗
          </Link>
          <Link className="plain-link" href="/code">
            Код этого сайта с объяснениями ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
