import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import SectionNav from "@/components/section-nav";
import {
  MagneticButton,
  CursorGlow,
  TiltCard,
  GradientGenerator,
} from "@/components/playground-experiments";

export const metadata = {
  title: "Песочница",
  description: "Настоящие работающие UI-эксперименты — не скриншоты, а живой код.",
};

export default function Playground() {
  return (
    <>
      <Header />
      <main data-section="practice" className="case section page-intro">
        <SectionNav />
        <Reveal>
          <p className="eyebrow">БЕЗ СКРИНШОТОВ</p>
          <h1>Живые эксперименты</h1>
          <p className="lead">
            Никаких скриншотов — всё ниже работает прямо на этой странице.
            Наведите курсор и попробуйте.
          </p>
        </Reveal>
        <Reveal className="playground-grid">
          <div className="playground-item">
            <h3>Магнитная кнопка</h3>
            <p>Кнопка слегка тянется к курсору.</p>
            <div className="playground-stage">
              <MagneticButton />
            </div>
          </div>
          <div className="playground-item">
            <h3>Курсорное свечение</h3>
            <p>Свечение следует за курсором внутри панели.</p>
            <div className="playground-stage playground-stage-flush">
              <CursorGlow />
            </div>
          </div>
          <div className="playground-item">
            <h3>Наклон карточки</h3>
            <p>3D-наклон карточки по позиции курсора.</p>
            <div className="playground-stage">
              <TiltCard />
            </div>
          </div>
          <div className="playground-item">
            <h3>Генератор градиента</h3>
            <p>Настройте градиент и скопируйте готовый CSS.</p>
            <GradientGenerator />
          </div>
        </Reveal>
        <Reveal className="actions services-cta">
          <Link className="button" href="/code">
            Смотреть реальный код ↗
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
