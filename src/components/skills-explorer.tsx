"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  projectOrder,
  skillAreas,
  skillItems,
  skillProjects,
  type ProjectId,
  type SkillArea,
} from "@/content/skills";

// Filterable "skill → proof" list for /skills. Two independent filters:
// area (Frontend, Telegram, …) and project (this site, AI_Agent_Artik, …).
// With a project picked, each card shows only that project's evidence and
// skills without any are hidden — so "what did AI_BOT actually use?" is one
// click. Server-rendered with everything visible; filtering is progressive.
// Without any filter the full list is long (especially on a phone), so it
// starts with the first few cards and a "show all" button.
const INITIAL_CARDS = 8;

export default function SkillsExplorer() {
  const [area, setArea] = useState<SkillArea | "all">("all");
  const [project, setProject] = useState<ProjectId | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(
    () =>
      skillItems
        .filter((s) => area === "all" || s.area === area)
        .map((s) => ({
          ...s,
          evidence: s.evidence.filter((e) => project === "all" || e.project === project),
        }))
        .filter((s) => s.evidence.length > 0),
    [area, project],
  );

  const collapsed = !expanded && area === "all" && project === "all" && visible.length > INITIAL_CARDS;

  const countFor = (a: SkillArea | "all", p: ProjectId | "all") =>
    skillItems.filter(
      (s) => (a === "all" || s.area === a) && s.evidence.some((e) => p === "all" || e.project === p),
    ).length;

  return (
    <div className="skills-explorer">
      <div className="skills-filters" role="group" aria-label="Фильтр по области">
        <span className="skills-filter-label">Область</span>
        <FilterChip active={area === "all"} onClick={() => setArea("all")} count={countFor("all", project)}>
          Все
        </FilterChip>
        {skillAreas.map((a) => (
          <FilterChip
            key={a.id}
            active={area === a.id}
            onClick={() => setArea(a.id)}
            count={countFor(a.id, project)}
          >
            {a.title}
          </FilterChip>
        ))}
      </div>
      <div className="skills-filters" role="group" aria-label="Фильтр по проекту">
        <span className="skills-filter-label">Проект</span>
        <FilterChip active={project === "all"} onClick={() => setProject("all")} count={countFor(area, "all")}>
          Все
        </FilterChip>
        {projectOrder.map((id) => (
          <FilterChip
            key={id}
            active={project === id}
            onClick={() => setProject(id)}
            count={countFor(area, id)}
            dot={id}
          >
            {skillProjects[id].title}
          </FilterChip>
        ))}
      </div>

      <p className="skills-result" aria-live="polite">
        {visible.length > 0
          ? `Показано навыков: ${collapsed ? INITIAL_CARDS : visible.length} из ${collapsed ? visible.length : skillItems.length}`
          : "Под такой фильтр ничего нет — попробуйте другую область или проект."}
      </p>

      <div className="skills-grid" id="skills-grid">
        {(collapsed ? visible.slice(0, INITIAL_CARDS) : visible).map((s) => (
          <article className="skill-card" key={s.title}>
            <p className="skill-card-area">{skillAreas.find((a) => a.id === s.area)?.title}</p>
            <h3>{s.title}</h3>
            <ul>
              {s.evidence.map((e) => (
                <li key={e.project + e.text}>
                  {/* A source without a repository (the "practice" one) is a plain
                      label: there is nothing to link to, and a dead link would be a lie. */}
                  {skillProjects[e.project].url ? (
                    <a
                      className={"skill-project skill-project-" + e.project}
                      href={skillProjects[e.project].url}
                      target={skillProjects[e.project].url.startsWith("/") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                    >
                      {skillProjects[e.project].title}
                    </a>
                  ) : (
                    <span className={"skill-project skill-project-" + e.project}>
                      {skillProjects[e.project].title}
                    </span>
                  )}
                  <span>{e.text}</span>
                  {e.page && (
                    <Link className="skill-page-link" href={e.page}>
                      Посмотреть на сайте: {e.page} ↗
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {collapsed && (
        <button
          type="button"
          className="button skills-more"
          aria-controls="skills-grid"
          onClick={() => setExpanded(true)}
        >
          Показать все навыки ({visible.length}) ↓
        </button>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  count,
  dot,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  dot?: ProjectId;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="skills-chip"
      aria-pressed={active}
      onClick={onClick}
      disabled={count === 0 && !active}
    >
      {dot && <i className={"skill-dot skill-dot-" + dot} aria-hidden="true" />}
      {children}
      <span className="skills-chip-count">{count}</span>
    </button>
  );
}
