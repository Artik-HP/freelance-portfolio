import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import CopyEmailButton from "@/components/copy-email-button";
import EstimateAssistant from "@/components/estimate-assistant";
import LeadForm from "@/components/lead-form";
import OrderTabs from "@/components/order-tabs";
import Reveal from "@/components/reveal";
import { process, profile } from "@/content/profile";
import { orderCopy } from "@/content/pages/order";
import { getLocale, pageMetadata } from "@/i18n/server";

// One page for everything about starting a project (2.0): the order form, the
// AI estimate and the direct contacts, as tabs. /estimate and /contact
// redirect here (next.config.ts), to #estimate and #contacts.

export async function generateMetadata({ params }: PageProps<"/[lang]/order">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = orderCopy[locale];
  return pageMetadata(locale, "/order", { title: t.metaTitle, description: t.metaDescription });
}

export default async function OrderPage({ params }: PageProps<"/[lang]/order">) {
  const locale = await getLocale(params);
  const t = orderCopy[locale];

  const formPanel = (
    <div className="order-layout">
      <div className="order-card" aria-label={t.form.label} role="group">
        <LeadForm source="order-page" />
      </div>
      <aside className="order-aside" aria-label={t.form.asideLabel}>
        <h2>{t.form.next}</h2>
        <ol className="order-steps">
          {process[locale].map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2>{t.form.unsure}</h2>
        <p>
          {t.form.unsureText}{" "}
          <Link className="plain-link" href="/order#estimate">
            {t.form.unsureLink} ↗
          </Link>
        </p>
        <h2>{t.form.demo}</h2>
        <p>
          <Link className="plain-link" href="/demo">
            {t.form.demoLink}
          </Link>
        </p>
      </aside>
    </div>
  );

  const estimatePanel = (
    <div data-section="estimate">
      <ul className="estimate-honesty">
        {t.estimate.honesty.map((line) => (
          <li key={line}>{line}</li>
        ))}
        <li>
          {t.estimate.secrets}{" "}
          <Link className="plain-link" href="/privacy">
            {t.estimate.privacy}
          </Link>
          .
        </li>
      </ul>
      <EstimateAssistant />
    </div>
  );

  const contactsPanel = (
    <>
      <div className="contact-card">
        <div>
          <h3>{t.contacts.direct}</h3>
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
          <h3>{t.contacts.platforms}</h3>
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
                {t.contacts.resume}
              </Link>
            </li>
            <li>
              <Link className="plain-link" href="/programs">
                {t.contacts.programs}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="muted services-cta">
        {t.contacts.note}{" "}
        <Link className="plain-link" href="/privacy">
          {t.contacts.privacy}
        </Link>
        .
      </p>
    </>
  );

  return (
    <>
      <Header />
      <main data-page="order" className="section page-intro order-page">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <OrderTabs
          label={t.tabsLabel}
          tabs={[
            { id: "form", label: t.tabs.form, hint: t.tabHints.form, panel: formPanel },
            { id: "estimate", label: t.tabs.estimate, hint: t.tabHints.estimate, panel: estimatePanel },
            { id: "contacts", label: t.tabs.contacts, hint: t.tabHints.contacts, panel: contactsPanel },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
