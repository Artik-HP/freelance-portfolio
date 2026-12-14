import type { Metadata } from "next";
import { labCopy } from "@/content/pages/lab";
import { getLocale, pageMetadata } from "@/i18n/server";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { githubRepositoriesUrl } from "@/content/portfolio";
import { profile } from "@/content/profile";

export async function generateMetadata({ params }: PageProps<"/[lang]/code">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = labCopy[locale].code;
  return pageMetadata(locale, "/code", { title: t.metaTitle, description: t.metaDescription });
}

const cursorGlowSnippet = `function step() {
  x += (targetX - x) * 0.14;
  y += (targetY - y) * 0.14;
  node.style.transform = \`translate3d(\${x}px, \${y}px, 0)\`;
  if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
    raf = requestAnimationFrame(step);
  } else {
    raf = null; // догнали курсор — не гоняем кадры вхолостую
  }
}`;

// Copied verbatim from src/lib/openrouter.ts — keep the two in step.
const reasoningFixSnippet = `body: JSON.stringify({
  model: OPENROUTER_MODEL,
  messages,
  max_tokens: maxTokens,
  temperature,
  // DeepSeek V4 Flash is a reasoning model: left on, it spends
  // completion tokens "thinking" before it ever writes a visible
  // answer, and a modest max_tokens can be exhausted by that phase
  // alone — content comes back null. Disabling it made replies
  // ~40x cheaper in testing and removed that failure mode entirely.
  reasoning: { enabled: false },
}),`;

export default async function Code({ params }: PageProps<"/[lang]/code">) {
  const locale = await getLocale(params);
  const t = labCopy[locale].code;
  return (
    <>
      <Header />
      <main data-page="code" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <h2>{t.glowTitle}</h2>
            <p>
              {t.glowText[0]}
              <code className="mono">cursor-glow.tsx</code>
              {t.glowText[1]} <code className="mono">requestAnimationFrame</code>
              {t.glowText[2]}
            </p>
            <div className="code-block">
              <div className="code-block-header">cursor-glow.tsx</div>
              <pre>
                <code>{cursorGlowSnippet}</code>
              </pre>
            </div>
          </Reveal>
          <Reveal>
            <h2>{t.bugTitle}</h2>
            <p>{t.bugText}</p>
            <div className="code-block">
              <div className="code-block-header">src/lib/openrouter.ts</div>
              <pre>
                <code>{reasoningFixSnippet}</code>
              </pre>
            </div>
          </Reveal>
        </div>
        <Reveal className="actions services-cta">
          <a
            className="button"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.github}
          </a>
          <a
            className="plain-link"
            href={githubRepositoriesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.repos}
          </a>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
