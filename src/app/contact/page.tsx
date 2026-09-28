import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import CopyEmailButton from "@/components/copy-email-button";
import { profile } from "@/content/profile";

export const metadata = {
  title: "Контакты",
  description:
    "Как связаться с Artem: телефон, email, GitHub и Freelancehunt. Форма заявки на сайте пока не отправляет данные.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main data-page="contact" className="case section page-intro">
        <Reveal>
          <p className="eyebrow">НАЧНЁМ С ВАШЕЙ ЗАДАЧИ</p>
          <h1>Контакты</h1>
          <p className="lead">
            Расскажите, кому нужен сайт, что он должен делать и когда вы
            хотите его запустить — отвечу по email или в Freelancehunt.
          </p>
        </Reveal>
        <Reveal className="contact-card">
          <div>
            <h3>Связаться</h3>
            <ul>
              <li>
                <a className="button" href={"mailto:" + profile.email}>
                  {profile.email} ↗
                </a>
              </li>
              <li>
                <CopyEmailButton email={profile.email} />
              </li>
              {profile.phone && (
                <li>
                  <a className="plain-link" href={"tel:" + profile.phone.replace(/\s+/g, "")}>
                    {profile.phone} ↗
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h3>Другие площадки</h3>
            <ul>
              {profile.github && (
                <li>
                  <a
                    className="plain-link"
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </li>
              )}
              {profile.freelance && (
                <li>
                  <a
                    className="plain-link"
                    href={profile.freelance}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Freelancehunt ↗
                  </a>
                </li>
              )}
              <li>
                <Link className="plain-link" href="/resume">
                  Резюме ↗
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>
        <Reveal>
          <p className="muted services-cta">
            Данные из этой страницы никуда не отправляются автоматически —
            сайт пока не принимает заявки через форму. Пишите напрямую на
            email или в Freelancehunt. Подробнее — в{" "}
            <Link className="plain-link" href="/privacy">
              политике конфиденциальности
            </Link>
            .
          </p>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
