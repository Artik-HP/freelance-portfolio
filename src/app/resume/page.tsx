import Link from "next/link";
import Image from "next/image";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import PrintButton from "@/components/print-button";
import { resumeIcons } from "@/components/resume-icons";
import {
  profile,
  projects,
  experience,
  resumeSkillGroups,
  externalProjects,
} from "@/content/profile";

export const metadata = {
  title: "Резюме",
  description:
    "Полное резюме прямо на сайте: навыки, путь, демонстрационные проекты и контакты — без необходимости что-либо скачивать.",
};

export default function Resume() {
  return (
    <>
      <Header />
      <main className="resume section">
        <Reveal>
          <p className="eyebrow">РЕЗЮМЕ</p>
          <h1>{profile.name}</h1>
          <p className="lead">
            Полное резюме на сайте — от интерфейсов и вёрстки до
            автоматизации, Telegram-ботов и AI-агентов. Ниже написано всё, без
            файла как единственного источника.
          </p>
        </Reveal>

        <Reveal>
          <section>
            <h2>Обо мне</h2>
            <p>{profile.about}</p>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>Что я умею</h2>
            <div className="resume-skill-grid">
              {resumeSkillGroups.map((group) => {
                const Icon = resumeIcons[group.icon];
                return (
                  <div className="resume-skill-card" key={group.title}>
                    <div className="resume-skill-card-icon">
                      <Icon />
                    </div>
                    <h3>{group.title}</h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>Как я к этому пришёл</h2>
            <ol className="process-detail">
              {experience.map((item, i) => (
                <li key={item.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.details}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2>Демонстрационные проекты</h2>
            <div className="resume-projects-grid">
              {projects.map((p) => (
                <article className="resume-project-card" key={p.slug}>
                  <Link
                    href={"/demos/" + p.slug}
                    className={"project-cover has-preview " + p.color}
                    aria-label={"Открыть демонстрацию: " + p.title}
                  >
                    <Image
                      src={p.preview}
                      alt={"Скриншот: " + p.title}
                      width={1440}
                      height={900}
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="cover-bottom" aria-hidden="true">
                      <span>{p.number}</span>
                      <span>Открыть демо ↗</span>
                    </div>
                  </Link>
                  <h3>
                    <Link href={"/projects/" + p.slug}>{p.title} ↗</Link>
                  </h3>
                  <p>{p.solution}</p>
                </article>
              ))}
              {externalProjects.map((p) => {
                const BotIcon = resumeIcons.bot;
                return (
                  <article className="resume-project-card" key={p.title}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-cover external-cover"
                      aria-label={"Открыть на GitHub: " + p.title}
                    >
                      <div className="external-cover-icon">
                        <BotIcon />
                      </div>
                      <div className="cover-bottom" aria-hidden="true">
                        <span>04</span>
                        <span>GitHub ↗</span>
                      </div>
                    </a>
                    <h3>
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.title} ↗
                      </a>
                    </h3>
                    <p>{p.description}</p>
                  </article>
                );
              })}
            </div>
          </section>
        </Reveal>

        <Reveal className="resume-meta-row">
          <section>
            <h2>Языки</h2>
            <p>{profile.languages}</p>
          </section>
          <section>
            <h2>Контакты</h2>
            {profile.email && (
              <p>
                <a href={"mailto:" + profile.email}>{profile.email}</a>
              </p>
            )}
            <div className="social-links">
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub: Artik-HP
                </a>
              )}
              {profile.freelance && (
                <a href={profile.freelance} target="_blank" rel="noopener noreferrer">
                  Freelancehunt: ArtikXXX
                </a>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal className="resume-download no-print">
          <h2>Хотите сохранить резюме?</h2>
          <p>
            Вся информация выше уже на сайте — скачивать ничего не нужно.
            Если удобнее иметь файл под рукой, ниже можно сохранить эту
            страницу как PDF.
          </p>
          <PrintButton />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
