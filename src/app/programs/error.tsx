"use client";
import Link from "next/link";
import { Header, Footer } from "@/components/header";

// Reached only when a page of the catalog has never been generated and GitHub
// cannot be reached right now; pages generated earlier keep being served.
export default function ProgramsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <Header />
    <main data-page="programs" className="portfolio-page programs-page">
      <div className="programs-body programs-unavailable" role="alert">
        <h1>Каталог временно недоступен</h1>
        <p>GitHub сейчас не отвечает. Данные появятся автоматически, как только связь восстановится.</p>
        <p className="programs-unavailable-actions">
          <button type="button" className="button" onClick={reset}>
            Попробовать снова
          </button>
          <Link className="button button-ghost" href="/projects">
            Описания проектов
          </Link>
        </p>
      </div>
    </main>
      <Footer />
    </>
  );
}
