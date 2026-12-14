import Link from "@/components/locale-link";
import { profile } from "@/content/profile";
import Reveal from "@/components/reveal";
import CopyEmailButton from "@/components/copy-email-button";
import OrderButton from "@/components/order-button";
import { homeCopy } from "@/content/pages/home";
import type { Locale } from "@/i18n/config";

export default function Contact({ locale }: { locale: Locale }) {
  const t = homeCopy[locale].contact;
  return (
    <section className="contact section" id="contact">
      <Reveal>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2>
          {t.title1}
          <br />
          {t.title2}
        </h2>
        <p>{t.text}</p>
      </Reveal>
      <Reveal className="contact-links">
        <div className="contact-start">
          <OrderButton source="home-contact" className="button light">
            {t.order}
          </OrderButton>
          <Link className="plain-link" href="/order#estimate">
            {t.estimate}
          </Link>
          <Link className="plain-link" href="/demo">
            {t.demo}
          </Link>
        </div>
        {/* profile.email is always set (src/content/profile.ts). */}
        {profile.email && (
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
