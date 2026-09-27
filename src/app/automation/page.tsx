import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { automation, automationSkills } from "@/content/profile";

export const metadata = {
  title: "Автоматизация и AI",
  description:
    "Node.js, Telegram-боты, AI-агенты и автоматизация — направление навыков помимо фронтенда.",
};

export default function Automation() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">NODE.JS / БОТЫ / AI-АГЕНТЫ</p>
          <h1>Автоматизация и AI</h1>
          <p className="lead">{automation.intro}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <p>{automation.practice}</p>
          </Reveal>
          <Reveal className="tools-grid">
            {automationSkills.map((group) => (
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
          <Reveal>
            <p>
              {automation.interest} AI-инструменты разработки (Claude Code,
              Codex) — тоже часть процесса на этой стороне; честный разбор
              того, как именно, — на странице{" "}
              <Link href="/ai-lab">AI Lab</Link>.
            </p>
          </Reveal>
        </div>
        <Reveal className="actions services-cta">
          <Link className="button" href="/skills">
            Навыки фронтенда ↗
          </Link>
          <Link className="plain-link" href="/tools">
            Инструменты ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
