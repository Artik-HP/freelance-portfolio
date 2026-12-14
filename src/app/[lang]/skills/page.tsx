import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import SkillsExplorer from "@/components/skills-explorer";
import { getSkillContent, projectOrder, type ProjectId } from "@/content/skills";
import { stack, tools } from "@/content/profile";
import { skillsCopy } from "@/content/pages/skills";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/skills">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = skillsCopy[locale];
  return pageMetadata(locale, "/skills", { title: t.metaTitle, description: t.metaDescription });
}

// Stack map (formerly /stack): the first technology in the center, the rest
// around it.
const categoryColor: Record<string, string> = {
  core: "var(--foreground)",
  frontend: "var(--cyan)",
  tools: "var(--blue)",
  ai: "var(--violet)",
};
const positions = [
  [320, 60],
  [487, 121],
  [576, 275],
  [545, 450],
  [409, 564],
  [231, 564],
  [95, 450],
  [64, 275],
  [153, 121],
];

export default async function Skills({ params }: PageProps<"/[lang]/skills">) {
  const locale = await getLocale(params);
  const t = skillsCopy[locale];
  const { skillAreas, skillItems, skillProjects } = getSkillContent(locale);
  const usedIn = (id: ProjectId) => skillItems.filter((s) => s.evidence.some((e) => e.project === id)).length;
  const center = stack[0];
  const satellites = stack.slice(1);

  return (
    <>
      <Header />
      <main data-page="skills" className="case section page-intro skills-page">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <nav className="page-jump" aria-label={t.jump}>
            {(Object.keys(t.jumpLinks) as (keyof typeof t.jumpLinks)[]).map((id) => (
              <a key={id} href={"#" + id}>
                {t.jumpLinks[id]}
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="stack">
          <Reveal className="skill-sources">
            {projectOrder.map((id) => {
              const p = skillProjects[id];
              const inner = (
                <>
                  <span className="skill-source-top">
                    <i className={"skill-dot skill-dot-" + id} aria-hidden="true" />
                    {p.url.startsWith("/") ? t.sourceCase : p.url ? t.sourceGithub : t.sourcePractice}
                  </span>
                  <strong>{p.title}</strong>
                  <span className="skill-source-stack">{p.stack}</span>
                  <span className="skill-source-count">
                    {p.url ? t.confirmed : t.stated}: <b>{usedIn(id)}</b>
                  </span>
                </>
              );
              const className = "skill-source skill-source-" + id;
              return p.url.startsWith("/") ? (
                <Link key={id} className={className} href={p.url}>
                  {inner}
                </Link>
              ) : p.url ? (
                <a key={id} className={className} href={p.url} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={id} className={className}>
                  {inner}
                </div>
              );
            })}
          </Reveal>

          <Reveal>
            <h2 id="explorer">{t.explorerTitle}</h2>
            <p className="skills-intro">{t.explorerIntro}</p>
            <SkillsExplorer />
          </Reveal>

          <Reveal>
            <h2 id="matrix">{t.matrixTitle}</h2>
            <p className="skills-intro">{t.matrixIntro}</p>
            <div className="skill-matrix-wrap" role="region" aria-label={t.matrixRegion} tabIndex={0}>
              <table className="skill-matrix">
                <thead>
                  <tr>
                    <th scope="col">{t.matrixSkill}</th>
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
                                    aria-label={skillProjects[id].url ? t.appliedIn + skillProjects[id].title : t.statedNoCode}
                                  />
                                ) : (
                                  <span className="sr-only">{t.no}</span>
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
            <h2 id="packages">{t.packagesTitle}</h2>
            <p className="skills-intro">{t.packagesIntro}</p>
            <div className="tools-grid">
              {/* the "practice" source has no repository, so no dependency list */}
              {projectOrder
                .filter((id) => skillProjects[id].packages.length > 0)
                .map((id) => (
                  <div className="tool-group" key={id}>
                    <h3>
                      <i className={"skill-dot skill-dot-" + id} aria-hidden="true" /> {skillProjects[id].title}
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

          <Reveal>
            <h2 id="stack">{t.stackTitle}</h2>
            <p className="skills-intro">{t.stackIntro}</p>
            <div className="stack-map-wrap">
              <svg viewBox="0 0 640 640" className="stack-map" role="img" aria-label={t.stackAria}>
                {satellites.map((s, i) => {
                  const [x, y] = positions[i];
                  return (
                    <line
                      key={"line-" + s.label}
                      x1="320"
                      y1="320"
                      x2={x}
                      y2={y}
                      stroke={categoryColor[s.category]}
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                    />
                  );
                })}
                <circle cx="320" cy="320" r="64" className="stack-pulse" aria-hidden="true" />
                <circle cx="320" cy="320" r="64" className="stack-pulse" aria-hidden="true" />
                <circle cx="320" cy="320" r="64" className="stack-node-center" />
                <text x="320" y="315" textAnchor="middle" className="stack-node-center-label">
                  {center.label.split(" ")[0]}
                </text>
                <text x="320" y="333" textAnchor="middle" className="stack-node-center-sub">
                  App Router
                </text>
                {satellites.map((s, i) => {
                  const [x, y] = positions[i];
                  return (
                    <g key={s.label}>
                      <circle cx={x} cy={y} r="8" fill={categoryColor[s.category]} />
                      <text x={x} y={y + (y > 320 ? 26 : -18)} textAnchor="middle" className="stack-node-label">
                        {s.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="stack-legend">
              {Object.entries(t.stackCategories).map(([key, label]) => (
                <span key={key}>
                  <i className={"dot-" + key} />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 id="tools">{t.toolsTitle}</h2>
            <p className="skills-intro">{t.toolsIntro}</p>
            <div className="tools-grid">
              {tools[locale].map((group) => (
                <div className="tool-group" key={group.group}>
                  <h3>{group.group}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="actions services-cta">
          <Link className="button" href="/resume">
            {t.ctaResume}
          </Link>
          <Link className="plain-link" href="/code">
            {t.ctaCode}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
