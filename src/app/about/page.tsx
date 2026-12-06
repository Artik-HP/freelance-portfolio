import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { profile } from "@/content/profile";

export const metadata = {
  title: "Обо мне",
  description:
    "Artem (Artik-HP) разрабатывает приложения для Windows и Android, Telegram-ботов и веб-инструменты.",
};

export default function About() {
  return (
    <>
      <Header />
      <main data-page="about" className="case section page-intro page-about">
        <Reveal>
          <p className="eyebrow">ОБО МНЕ</p>
          <h1>Привет, я {profile.name}.</h1>
          <p className="lead">{profile.title}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <h2>Чем занимаюсь</h2>
            <p>{profile.about}</p>
          </Reveal>
          <Reveal>
            <h2>Навыки</h2>
            <p>{profile.skills}</p>
            <Link className="plain-link" href="/skills">Навыки на примерах проектов ↗</Link>
          </Reveal>
          <Reveal>
            <h2>Языки</h2>
            <p>{profile.languages}</p>
          </Reveal>
          <Reveal className="actions">
            <Link className="button" href="/resume">
              Смотреть резюме ↗
            </Link>
            <Link className="plain-link" href="/contact">
              Связаться ↗
            </Link>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
