import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { stack } from "@/content/profile";

export const metadata = {
  title: "Карта стека",
  description: "Технологии реального проекта в виде карты, а не списка логотипов.",
};

const categoryColor: Record<string, string> = {
  core: "var(--foreground)",
  frontend: "var(--cyan)",
  tools: "var(--blue)",
  ai: "var(--violet)",
};

const categoryLabel: Record<string, string> = {
  core: "Ядро",
  frontend: "Frontend",
  tools: "Инструменты",
  ai: "AI-процесс",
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

export default function Stack() {
  const center = stack[0];
  const satellites = stack.slice(1);
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">СТРУКТУРА СТЕКА</p>
          <h1>Карта стека</h1>
          <p className="lead">
            Те же технологии, что в резюме и коде — но как карта связей
            вокруг основы проекта, а не ряд логотипов.
          </p>
        </Reveal>
        <Reveal className="stack-map-wrap">
          <svg viewBox="0 0 640 640" className="stack-map" role="img" aria-label="Карта стека технологий">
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
                  <circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill={categoryColor[s.category]}
                  />
                  <text
                    x={x}
                    y={y + (y > 320 ? 26 : -18)}
                    textAnchor="middle"
                    className="stack-node-label"
                  >
                    {s.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </Reveal>
        <Reveal className="stack-legend">
          {Object.entries(categoryLabel).map(([key, label]) => (
            <span key={key}>
              <i className={"dot-" + key} />
              {label}
            </span>
          ))}
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/skills">
            Матрица навыков ↗
          </Link>
          <Link className="plain-link" href="/tools">
            Инструменты процесса ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
