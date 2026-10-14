import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import CopyEmailButton from "@/components/copy-email-button";
import OrderButton from "@/components/order-button";
import { profile } from "@/content/profile";

export const metadata = {
  title: "Контакты",
  description:
    "Как начать работу с Artem: заявка на разработку, демонстрация, расчёт стоимости с ИИ-ассистентом, а также телефон, email, GitHub и Freelancehunt.",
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
            Проще всего начать с заявки: опишите задачу, и она придёт мне в Telegram. Можно сначала посмотреть
            демонстрацию или прикинуть стоимость вместе с ИИ-ассистентом. А если удобнее по-старому — email, телефон и
            Freelancehunt ниже.
          </p>
        </Reveal>

        <Reveal className="start-grid">
          <section className="start-card">
            <h2>Заказать разработку</h2>
            <p>
              Короткая форма: что нужно сделать, как с вами связаться, срок и бюджет — если хотите их назвать.
              Регистрации и оплаты нет.
            </p>
            <OrderButton source="contact" className="button">
              Заказать разработку
            </OrderButton>
          </section>
          <section className="start-card">
            <h2>Посмотреть демонстрацию</h2>
            <p>
              Три коротких ролика: Excel-агент, Telegram-бот и AI-ассистент. Это сценарии на тестовых данных, а не
              записи рабочих систем.
            </p>
            <Link href="/demo" className="button button-ghost">
              Смотреть ролики ↗
            </Link>
          </section>
          <section className="start-card">
            <h2>Рассчитать стоимость</h2>
            <p>
              ИИ-ассистент задаст уточняющие вопросы и соберёт описание проекта. Цену назову я сам, когда его прочитаю.
            </p>
            <Link href="/estimate" className="button button-ghost">
              Начать расчёт ↗
            </Link>
          </section>
        </Reveal>

        <Reveal className="contact-card">
          <div>
            <h3>Связаться напрямую</h3>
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
                  <a className="plain-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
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
            Заявка из формы уходит мне в Telegram и на сайте не хранится; email, телефон и Freelancehunt — запасные
            пути, если форма недоступна. Подробнее — в{" "}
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
