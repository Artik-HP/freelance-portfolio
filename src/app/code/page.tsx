import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { githubRepositoriesUrl } from "@/content/portfolio";
import { profile } from "@/content/profile";

export const metadata = {
  title: "Код",
  description:
    "Реальные фрагменты кода из этого репозитория, а не выдуманная статистика GitHub.",
};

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

const reasoningFixSnippet = `body: JSON.stringify({
  model: MODEL,
  messages: [{ role: "system", content: SYSTEM_PROMPT }, ...pageContext(page), ...history],
  max_tokens: MAX_TOKENS,
  temperature: 0.4,
  // Без этого DeepSeek иногда тратил весь max_tokens на скрытое
  // "размышление" и возвращал пустой content — баг нашёлся при
  // тестировании, а не выдуман для этой страницы.
  reasoning: { enabled: false },
}),`;

export default function Code() {
  return (
    <>
      <Header />
      <main data-page="code" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">РЕАЛЬНЫЙ КОД</p>
          <h1>Код</h1>
          <p className="lead">
            Без выдуманной статистики коммитов — два настоящих фрагмента из
            этого репозитория, каждый честно объяснён.
          </p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <h2>Плавное свечение без лишней работы</h2>
            <p>
              Позиция свечения курсора (
              <code className="mono">cursor-glow.tsx</code>) пишется прямо в
              DOM через ref на каждый <code className="mono">requestAnimationFrame</code>,
              а не через React state — иначе на каждый пиксель движения мыши
              был бы ре-рендер. Цикл сам останавливается, как только
              свечение догнало курсор, вместо бесконечного расчёта вхолостую.
            </p>
            <div className="code-block">
              <div className="code-block-header">cursor-glow.tsx</div>
              <pre>
                <code>{cursorGlowSnippet}</code>
              </pre>
            </div>
          </Reveal>
          <Reveal>
            <h2>Найденный баг: пустые ответы от AI</h2>
            <p>
              Чат-виджет использует reasoning-модель DeepSeek через
              OpenRouter. Без флага ниже модель иногда тратила весь лимит
              токенов на скрытое «размышление» и возвращала пустой ответ —
              обнаружилось при живом тестировании, не в теории.
            </p>
            <div className="code-block">
              <div className="code-block-header">
                src/app/api/chat/route.ts
              </div>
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
            Профиль на GitHub ↗
          </a>
          <a
            className="plain-link"
            href={githubRepositoriesUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Открытые репозитории ↗
          </a>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
