import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";

export const metadata = {
  title: "AI Lab",
  description:
    "Как AI-инструменты встроены в рабочий процесс — честно, без имитации готового AI-продукта.",
};

const loop = [
  {
    step: "01",
    title: "Задача",
    text: "Формулирую конкретную, проверяемую задачу: что должно измениться в коде и как я пойму, что это сделано правильно.",
  },
  {
    step: "02",
    title: "Промпт ассистенту",
    text: "Описываю задачу и контекст Codex или Claude Code — с ограничениями, которые важны для проекта (стек, конвенции, что нельзя ломать).",
  },
  {
    step: "03",
    title: "Черновой результат",
    text: "Получаю первую версию решения. Она ускоряет рутину, но не считается готовой без проверки.",
  },
  {
    step: "04",
    title: "Ручная проверка",
    text: "Читаю код построчно, прогоняю сценарии в браузере, запускаю lint, typecheck и тесты. Это шаг, который не делегируется.",
  },
];

export default function AiLab() {
  return (
    <>
      <Header />
      <main className="case section page-intro dot-grid">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">БЕЗ ИМИТАЦИИ</p>
          <h1>Как я работаю с AI</h1>
          <p className="lead">
            Здесь честно — без выдуманных цифр и без AI, который притворяется
            тем, чем не является. Ниже — как AI-инструменты реально встроены в
            процесс разработки, а плавающий чат в углу экрана (на любой
            странице сайта) — отдельная, по-настоящему рабочая вещь: подробнее
            о нём чуть ниже.
          </p>
        </Reveal>
        <div className="stack">
          <Reveal>
            <p>
              Codex и Claude Code — часть рабочего процесса на этом сайте и в
              демонстрационных проектах. Они помогают быстрее проходить
              рутинные шаги: разметку, повторяющуюся логику, черновые
              варианты текста. Финальное решение и ответственность за него —
              всегда моя: код читается, тестируется и проверяется вручную на
              реальных сценариях, прежде чем считается готовым.
            </p>
          </Reveal>
          <Reveal>
            <h2>Цикл проверки</h2>
            <ol className="process-detail">
              {loop.map((item) => (
                <li key={item.step}>
                  <span>{item.step}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <h2>Чат в углу экрана</h2>
            <p>
              Кнопка чата, доступная на любой странице сайта, — не Артём и не
              заранее написанные ответы. Это реальный вызов языковой модели
              DeepSeek через API-провайдера{" "}
              <a
                href="https://openrouter.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenRouter
              </a>
              . Модель не знает содержимое этого сайта — она отвечает на общие
              вопросы, а не заменяет собой раздел «Услуги» или резюме.
              Переписка нигде не сохраняется на сервере: она живёт только в
              открытой вкладке браузера и пропадает при перезагрузке
              страницы.
            </p>
          </Reveal>
        </div>
        <Reveal className="actions services-cta">
          <Link className="button" href="/code">
            Смотреть реальный код ↗
          </Link>
          <Link className="plain-link" href="/playground">
            Живые эксперименты ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
