import Link from "next/link";
import Image from "next/image";
import { Header, Footer } from "@/components/header";
import Contact from "@/components/contact";
import { projects, profile, services } from "@/content/profile";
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
              Новый <span>цифровой</span>
              <br />
              уровень.
            </h1>
            <p className="hero-copy">
              Создаю понятные сайты и удобные интерфейсы для малого бизнеса. С
              вниманием к деталям — на каждом экране.
            </p>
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
        <div className="tech-strip">
          <span>TypeScript</span>
          <span>React</span>
          <span>Next.js</span>
          <span>Адаптивный дизайн</span>
          <span>Внимание к деталям</span>
        </div>
        <section id="projects" className="section">
          <div className="section-heading">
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
          </div>
          <div className="project-grid">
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
          </div>
        </section>
        <section className="section services" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ЧЕМ МОГУ ПОМОЧЬ</p>
              <h2>
                От первой страницы
                <br />
                до рабочего инструмента.
              </h2>
            </div>
          </div>
          {services.map(({ number: n, title: t, description: d }) => (
            <div className="service" key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span aria-hidden="true">↗</span>
            </div>
          ))}
        </section>
        <section className="section about">
          <div>
            <p className="eyebrow">ПОДХОД К РАБОТЕ</p>
            <h2>
              Понятный процесс.
              <br />
              Проверяемый результат.
            </h2>
            <p>{profile.about}</p>
            <Link className="plain-link" href="/resume">
              Посмотреть резюме ↗
            </Link>
          </div>
          <ol className="steps">
            {[
              [
                "Обсуждаем задачу",
                "Фиксируем страницы, функции, материалы и критерии готовности.",
              ],
              [
                "Собираем и показываем",
                "Делаем первую версию, смотрим результат и уточняем детали.",
              ],
              [
                "Проверяем и запускаем",
                "Проверяем основные сценарии и адаптивность, готовим сайт к публикации.",
              ],
            ].map(([t, d], i) => (
              <li key={t}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
