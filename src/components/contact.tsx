import { profile } from "@/content/profile";
import Reveal from "@/components/reveal";
import CopyEmailButton from "@/components/copy-email-button";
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
          Расскажите, кому нужен сайт, что он должен делать и когда вы хотите
          его запустить.
        </p>
      </Reveal>
      <Reveal className="contact-links">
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
