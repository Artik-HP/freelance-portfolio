import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { services } from "@/content/profile";
import { simpleCopy } from "@/content/pages/simple";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].services;
  return pageMetadata(locale, "/services", { title: t.metaTitle, description: t.metaDescription });
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const locale = await getLocale(params);
  const t = simpleCopy[locale].services;
  return (
    <>
      <Header />
      <main data-page="services" className="section page-intro">
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <Reveal className="service-detail-grid">
          {services[locale].map((s) => (
            <div className="service-card" key={s.number}>
              <span>{s.number}</span>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <p>{s.details}</p>
            </div>
          ))}
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/process">
            {t.process}
          </Link>
          <Link className="plain-link" href="/order">
            {t.discuss}
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
