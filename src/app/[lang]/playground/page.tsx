import type { Metadata } from "next";
import { labCopy } from "@/content/pages/lab";
import { getLocale, pageMetadata } from "@/i18n/server";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import {
  MagneticButton,
  CursorGlow,
  TiltCard,
  GradientGenerator,
} from "@/components/playground-experiments";

export async function generateMetadata({ params }: PageProps<"/[lang]/playground">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = labCopy[locale].playground;
  return pageMetadata(locale, "/playground", { title: t.metaTitle, description: t.metaDescription });
}

export default async function Playground({ params }: PageProps<"/[lang]/playground">) {
  const locale = await getLocale(params);
  const t = labCopy[locale].playground;
  const [magnetic, glow, tilt, gradient] = t.items;
  return (
    <>
      <Header />
      <main data-page="playground" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <Reveal className="playground-grid">
          <div className="playground-item">
            <h3>{magnetic[0]}</h3>
            <p>{magnetic[1]}</p>
            <div className="playground-stage">
              <MagneticButton />
            </div>
          </div>
          <div className="playground-item">
            <h3>{glow[0]}</h3>
            <p>{glow[1]}</p>
            <div className="playground-stage playground-stage-flush">
              <CursorGlow />
            </div>
          </div>
          <div className="playground-item">
            <h3>{tilt[0]}</h3>
            <p>{tilt[1]}</p>
            <div className="playground-stage">
              <TiltCard />
            </div>
          </div>
          <div className="playground-item">
            <h3>{gradient[0]}</h3>
            <p>{gradient[1]}</p>
            <GradientGenerator />
          </div>
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/code">
            {t.code}
          </Link>
          <Link className="plain-link" href="/ai-lab">
            AI Lab ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
