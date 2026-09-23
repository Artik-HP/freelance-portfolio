"use client";
import { useState } from "react";
import { profile } from "@/content/profile";
export default function Contact() {
  const [message, setMessage] = useState("");
  return (
    <section className="contact section" id="contact">
      <div>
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
      </div>
      <div className="contact-links">
        {profile.email ? (
          <>
            <a className="button light" href={"mailto:" + profile.email}>
              {profile.email} ↗
            </a>
            <button
              className="text-button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(profile.email);
                  setMessage("Адрес скопирован");
                } catch {
                  setMessage("Не удалось скопировать. Выделите адрес вручную.");
                }
              }}
            >
              Скопировать email
            </button>
            <p role="status">{message}</p>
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
      </div>
    </section>
  );
}
