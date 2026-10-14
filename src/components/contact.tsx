import Link from "next/link";
import { profile } from "@/content/profile";
import Reveal from "@/components/reveal";
import CopyEmailButton from "@/components/copy-email-button";
import OrderButton from "@/components/order-button";
export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <Reveal>
        <p className="eyebrow">НАЧНЁМ С ВАШЕЙ ЗАДАЧИ</p>
        <h2>
          Есть идея?
          <br />
          Давайте обсудим.
        </h2>
        <p>
          Расскажите, кому нужен сайт или бот, что он должен делать и когда вы
          хотите его запустить. Проще всего — заявкой: она придёт мне в
          Telegram.
        </p>
      </Reveal>
      <Reveal className="contact-links">
        <div className="contact-start">
          <OrderButton source="home-contact" className="button light">
            Заказать разработку
          </OrderButton>
          <Link className="plain-link" href="/estimate">
            Рассчитать стоимость ↗
          </Link>
          <Link className="plain-link" href="/demo">
            Посмотреть демонстрацию ↗
          </Link>
        </div>
        {profile.email ? (
          <>
            <a className="button light" href={"mailto:" + profile.email}>
              {profile.email} ↗
            </a>
            <CopyEmailButton email={profile.email} />
            {profile.phone && (
              <a className="plain-link" href={"tel:" + profile.phone.replace(/\s+/g, "")}>
                {profile.phone}
              </a>
            )}
          </>
        ) : (
          <p className="contact-note">
            Контакт для новых проектов скоро появится.
            <br />
            Пока можно познакомиться с работами и резюме.
          </p>
        )}
        <div className="social-links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
          {profile.freelance && (
            <a
              href={profile.freelance}
              target="_blank"
              rel="noopener noreferrer"
            >
              Freelancehunt ↗
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}
