import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Contact from "@/components/contact";
import Reveal from "@/components/reveal";
import CountUp from "@/components/count-up";
import OrderButton from "@/components/order-button";
import ProjectCover from "@/components/project-cover";
import { profile, services, process, externalProjects } from "@/content/profile";
import { shopHeroImage, shopProducts } from "@/content/shop";
const techItems = [
  "TypeScript",
  "React",
  "Next.js",
  "Адаптивный дизайн",
  "OpenRouter",
  "VPS",
  "Cloudflare",
  "OVHcloud",
  "Playwright",
  "Codex",
  "Claude Code",
];
const stats = [
  { value: "03", label: "реальных проекта" },
  { value: "100%", label: "честного контента — без выдуманных кейсов" },
];

// Small line icons for the hero's secondary buttons (decorative: the label
// next to each one says what it does).
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10 8.7v6.6l5.4-3.3L10 8.7Z" fill="currentColor" />
    </svg>
  );
}
function CalcIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <rect x="5" y="3.5" width="14" height="17" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
export default function Home() {
  return (
    <>
      <Header />
      <main data-page="home">
        <section className="hero">
          <div>
            <p className="eyebrow">ВЕБ-РАЗРАБОТКА / ОТ ИДЕИ ДО ЗАПУСКА</p>
            <h1>
              <span className="hero-line">
                <span>
                  Новый <span className="hero-accent">цифровой</span>
                </span>
              </span>{" "}
              <span className="hero-line">
                <span>уровень.</span>
              </span>
            </h1>
            <p className="hero-copy">
              Создаю понятные сайты и удобные интерфейсы для малого бизнеса. С
              вниманием к деталям — на каждом экране.
            </p>
            {/* The three ways to start. Order is a dialog (the form), the other two are
                pages: /demo (videos) and /estimate (AI assistant). They come before the
                "also" pill below: on a laptop (≈740px of window height at 125% scaling)
                the buttons have to be on the first screen, the pill need not be. */}
            <div className="hero-cta">
              <OrderButton source="hero" className="button hero-cta-main">
                Заказать разработку
              </OrderButton>
              {/* the line break after the main button (the others follow on the next row) */}
              <span className="hero-cta-break" aria-hidden="true" />
              <Link href="/demo" className="button button-ghost">
                <PlayIcon />
                Посмотреть демонстрацию
              </Link>
              <Link href="/estimate" className="button button-ghost">
                <CalcIcon />
                Рассчитать стоимость
              </Link>
            </div>
            <Link href="/automation" className="hero-badge">
              <span aria-hidden="true">⚡</span> Также делаю: автоматизация и
              AI-агенты
            </Link>
            <div className="actions hero-more">
              <a className="plain-link" href="#projects">
                Смотреть работы ↗
              </a>
              <a className="plain-link" href="#services">
                Чем могу помочь
              </a>
            </div>
          </div>
          <div className="hero-work">
            <div className="window-bar">
              <span>РЕАЛЬНЫЙ ПРОЕКТ</span>
              <span>01 / 03</span>
            </div>
            <div className="hero-preview">
              <p>AI_AGENT_ARTIK</p>
              <h2>
                Один агент,
                <br />
                три интерфейса.
              </h2>
              <div className="preview-line" />
              <div className="preview-bottom">
                <span>
                  CLI · Telegram
                  <br />
                  · веб-интерфейс
                </span>
                <a
                  href="https://github.com/Artik-HP/AI_Agent_Artik"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Открыть репозиторий AI_Agent_Artik на GitHub"
                >
                  ↗
                </a>
              </div>
            </div>
            <div className="preview-caption">
              <span>Node.js · AI-агент</span>
              <span>GitHub</span>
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
          <Reveal className="stats-row">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <strong>
                  <CountUp value={s.value} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </section>
        <section id="projects" className="section">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">ПРАКТИКА ВМЕСТО ОБЕЩАНИЙ</p>
              <h2>
                Реальные работы<span className="muted"> / 03</span>
              </h2>
            </div>
            <p>
              Не демо для портфолио — рабочие инструменты, которыми
              пользуюсь сам.
            </p>
          </Reveal>
          <Reveal className="project-grid">
            {externalProjects.map((p, i) => (
              <article className="project" key={p.title}>
                <ProjectCover project={p} index={i} />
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
            ))}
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
        <section className="section shop-teaser dot-grid" id="shop">
          <Reveal className="shop-teaser-inner">
            <div className="shop-teaser-copy">
              <span className="shop-badge">Демонстрационный проект</span>
              <h2>
                Демо-магазин косметики.
                <br />
                Каталог на {shopProducts.length} товаров.
              </h2>
              <p>
                Отдельный раздел портфолио: вымышленный бренд Lumora, каталог,
                карточки и страницы товаров — чтобы показать, как устроен
                интернет-магазин на Next.js. Реальных продаж, корзины и оплаты
                здесь нет.
              </p>
              <Link className="button" href="/shop">
                Открыть магазин ↗
              </Link>
            </div>
            {/* Decorative: the button beside it already leads to the shop. */}
            <Link href="/shop" className="shop-teaser-art" tabIndex={-1} aria-hidden="true">
              <Image
                src={shopHeroImage.src}
                alt=""
                width={shopHeroImage.width}
                height={shopHeroImage.height}
                sizes="(max-width: 900px) 92vw, 520px"
              />
            </Link>
          </Reveal>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
