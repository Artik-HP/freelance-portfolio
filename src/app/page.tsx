import Link from "next/link";
import Image from "next/image";
import { Header, Footer } from "@/components/header";
import Contact from "@/components/contact";
import Reveal from "@/components/reveal";
import { resumeIcons } from "@/components/resume-icons";
import {
  projects,
  profile,
  services,
  process,
  externalProjects,
} from "@/content/profile";
const techItems = [
  "TypeScript",
  "React",
  "Next.js",
  "Адаптивный дизайн",
  "localStorage",
  "Playwright",
  "Codex",
  "Claude Code",
];
const stats = [
  { value: "03", label: "демонстрационных проекта" },
  { value: "17", label: "автотестов Playwright" },
  { value: "100%", label: "честного контента — без выдуманных кейсов" },
];
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">ВЕБ-РАЗРАБОТКА / ОТ ИДЕИ ДО ЗАПУСКА</p>
            <h1>
              Ваш бизнес.
              <br />
              Сайт, который
              <br />
              приводит <span>клиентов</span>.
            </h1>
            <p className="hero-copy">
              Создаю понятные сайты и удобные интерфейсы для малого бизнеса. С
              вниманием к деталям — на каждом экране.
            </p>
            <Link href="/automation" className="hero-badge">
              <span aria-hidden="true">⚡</span> Также делаю: автоматизация и
              AI-агенты
            </Link>
            <div className="actions">
              <a className="button" href="#projects">
                Смотреть работы ↗
              </a>
              <a className="plain-link" href="#services">
                Чем могу помочь
              </a>
            </div>
          </div>
          <div className="hero-work">
            <div className="window-bar">
              <span>ИЗБРАННЫЙ ПРОЕКТ</span>
              <span>01 / 03</span>
            </div>
            <div className="hero-preview">
              <p>ЧИСТОЕ ПРОСТРАНСТВО</p>
              <h2>
                Больше времени
                <br />
                для важного.
              </h2>
              <div className="preview-line" />
              <div className="preview-bottom">
                <span>
                  Уборка дома
                  <br />
                  без лишних забот
                </span>
                <Link
                  href="/demos/cleaning"
                  aria-label="Открыть демонстрацию клининга"
                >
                  ↗
                </Link>
              </div>
            </div>
            <div className="preview-caption">
              <span>Сайт услуг + калькулятор</span>
              <span>Демонстрация</span>
            </div>
          </div>
        </section>
        <Reveal className="marquee">
          <div className="marquee-track" aria-hidden="true">
            {[...techItems, ...techItems].map((t, i) => (
              <span key={t + i}>{t}</span>
            ))}
          </div>
          <span className="sr-only">{techItems.join(", ")}</span>
        </Reveal>
        <section className="section stats-section">
          <div className="stats-row">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="projects" className="section">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">ПРАКТИКА ВМЕСТО ОБЕЩАНИЙ</p>
              <h2>
                Избранные работы<span className="muted"> / 03</span>
              </h2>
            </div>
            <p>
              Три демонстрационных проекта.
              <br />
              Каждый можно открыть и попробовать.
            </p>
          </Reveal>
          <Reveal className="project-grid">
            {projects.map((p) => (
              <article className="project" key={p.slug}>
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
                <div className="project-info">
                  <p className="eyebrow">ДЕМОНСТРАЦИОННЫЙ ПРОЕКТ</p>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <Link className="plain-link" href={"/projects/" + p.slug}>
                    Подробнее о работе ↗
                  </Link>
                </div>
              </article>
            ))}
            {externalProjects.map((p) => {
              const BotIcon = resumeIcons.bot;
              return (
                <article className="project" key={p.title}>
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
                  <div className="project-info">
                    <p className="eyebrow">РЕАЛЬНЫЙ ПРОЕКТ · GITHUB</p>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <a
                      className="plain-link"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Открыть репозиторий ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </section>
        <section className="section services" id="services">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">ЧЕМ МОГУ ПОМОЧЬ</p>
              <h2>
                От первой страницы
                <br />
                до рабочего инструмента.
              </h2>
            </div>
            <Link className="plain-link" href="/services">
              Все услуги подробно ↗
            </Link>
          </Reveal>
          <Reveal>
            {services.map(({ number: n, title: t, description: d }) => (
              <Link className="service" href="/services" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </Reveal>
        </section>
        <section className="section about">
          <Reveal>
            <p className="eyebrow">ПОДХОД К РАБОТЕ</p>
            <h2>
              Понятный процесс.
              <br />
              Проверяемый результат.
            </h2>
            <p>{profile.about}</p>
            <div className="actions">
              <Link className="plain-link" href="/about">
                Подробнее обо мне ↗
              </Link>
              <Link className="plain-link" href="/resume">
                Посмотреть резюме ↗
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <ol className="steps">
              {process.map(({ title: t, description: d }, i) => (
                <li key={t}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link className="plain-link" href="/process">
              Процесс работы подробнее ↗
            </Link>
          </Reveal>
        </section>
        <section className="section ai-teaser dot-grid">
          <Reveal className="ai-teaser-inner">
            <div>
              <p className="eyebrow">AI В РАБОЧЕМ ПРОЦЕССЕ</p>
              <h2>
                AI ускоряет рутину.
                <br />
                Проверяю всё сам.
              </h2>
              <p>
                Codex и Claude Code — часть процесса разработки, а не
                маркетинговый ярлык. Честный разбор того, как это устроено на
                практике — плюс то, чем это не является: чат в углу экрана
                отвечает независимая модель, а не Артём.
              </p>
              <Link className="button" href="/ai-lab">
                Открыть AI Lab ↗
              </Link>
            </div>
          </Reveal>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
