import Link from "next/link";
import { Header, Footer } from "@/components/header";
import LeadForm from "@/components/lead-form";
import Reveal from "@/components/reveal";
import { process, profile } from "@/content/profile";

export const metadata = {
  title: "Заказать разработку",
  description:
    "Опишите задачу — заявка придёт Артёму в Telegram. Сайт, Telegram-бот, Excel-агент, AI-ассистент или настройка сервера.",
};

export default function OrderPage() {
  return (
    <>
      <Header />
      <main data-page="order" className="section page-intro order-page">
        <Reveal>
          <p className="eyebrow">ЗАЯВКА</p>
          <h1>Заказать разработку</h1>
          <p className="lead">
            Опишите задачу своими словами — заявка придёт Артёму в Telegram. Цену и сроки обсуждают после того, как
            он прочитает описание.
          </p>
        </Reveal>

        <div className="order-layout">
          <section className="order-card" aria-label="Форма заявки">
            <LeadForm source="order-page" />
          </section>

          <aside className="order-aside" aria-label="Что дальше и другие способы связи">
            <h2>Что будет дальше</h2>
            <ol className="order-steps">
              {process.map((step, i) => (
                <li key={step.title}>
                  <span aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2>Не знаете, как описать?</h2>
            <p>
              ИИ-ассистент задаст уточняющие вопросы и соберёт предварительное описание проекта, которое можно
              отправить прямо оттуда.{" "}
              <Link className="plain-link" href="/estimate">
                Рассчитать стоимость ↗
              </Link>
            </p>

            <h2>Если форма неудобна</h2>
            <ul className="order-direct">
              <li>
                <a className="plain-link" href={"mailto:" + profile.email}>
                  {profile.email}
                </a>
              </li>
              {profile.phone && (
                <li>
                  <a className="plain-link" href={"tel:" + profile.phone.replace(/\s+/g, "")}>
                    {profile.phone}
                  </a>
                </li>
              )}
              {profile.freelance && (
                <li>
                  <a className="plain-link" href={profile.freelance} target="_blank" rel="noopener noreferrer">
                    Freelancehunt ↗
                  </a>
                </li>
              )}
            </ul>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
