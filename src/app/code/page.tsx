import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import { profile } from "@/content/profile";

export const metadata = {
  title: "Код",
  description:
    "Реальные фрагменты кода из этого репозитория, а не выдуманная статистика GitHub.",
};

const useLocalSnippet = `export function useLocal<T>(
  key: string,
  initial: T,
  validate: (v: unknown) => v is T,
) {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return "__storage_unavailable__";
      }
    },
    () => null,
  );
  let value = initial;
  let storageWarning =
    raw === "__storage_unavailable__"
      ? "Хранилище браузера недоступно. Сохранение изменений невозможно."
      : "";
  try {
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (validate(parsed)) value = parsed;
      else
        storageWarning =
          "Сохранённые данные повреждены. Показаны исходные демоданные.";
    }
  } catch {
    if (!storageWarning)
      storageWarning = "Сохранённые данные повреждены.";
  }
  return [value, save, storageWarning] as const;
}`;

const calcSnippet = `const n = Number(area);
const valid =
  area.trim() !== "" && Number.isFinite(n) && n >= 10 && n <= 1000;
const total = n * Number(rate) + (windows ? 600 : 0) + (oven ? 350 : 0);`;

export default function Code() {
  return (
    <>
      <Header />
      <main className="case section page-intro">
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
            <h2>Честное хранилище в браузере</h2>
            <p>
              Хук <code className="mono">useLocal</code> из{" "}
              <code className="mono">src/components/use-local.ts</code>{" "}
              оборачивает localStorage через{" "}
              <code className="mono">useSyncExternalStore</code>: данные
              синхронизируются между вкладками, а повреждённые записи не
              обрушивают интерфейс — вместо этого показывается предупреждение
              и исходные демоданные.
            </p>
            <div className="code-block">
              <div className="code-block-header">use-local.ts</div>
              <pre>
                <code>{useLocalSnippet}</code>
              </pre>
            </div>
          </Reveal>
          <Reveal>
            <h2>Валидация вместо доверия к вводу</h2>
            <p>
              Из калькулятора демонстрации «Чистое пространство»: площадь
              проверяется на пустоту, конечность и границы диапазона прежде,
              чем участвовать в расчёте — некорректный ввод не превращается в{" "}
              <code className="mono">NaN</code> на экране.
            </p>
            <div className="code-block">
              <div className="code-block-header">demos/cleaning/page.tsx</div>
              <pre>
                <code>{calcSnippet}</code>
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
          <Link className="plain-link" href="/projects/cleaning">
            Смотреть проект целиком ↗
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
