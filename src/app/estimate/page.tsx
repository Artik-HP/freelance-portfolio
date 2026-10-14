import Link from "next/link";
import { Header, Footer } from "@/components/header";
import EstimateAssistant from "@/components/estimate-assistant";
import Reveal from "@/components/reveal";

export const metadata = {
  title: "Рассчитать стоимость",
  description:
    "ИИ-ассистент задаёт уточняющие вопросы, собирает предварительное описание проекта и по вашей кнопке отправляет его Артёму. Цену и сроки назначает Артём.",
};

export default function EstimatePage() {
  return (
    <>
      <Header />
      <main data-page="estimate" className="section page-intro estimate-page">
        <Reveal>
          <p className="eyebrow">РАСЧЁТ СТОИМОСТИ</p>
          <h1>Рассчитать стоимость</h1>
          <p className="lead">
            Расскажите о задаче — ИИ-ассистент уточнит детали и соберёт предварительное описание проекта. Его можно
            отправить Артёму одной кнопкой; стоимость и сроки он назовёт сам, когда прочитает описание.
          </p>
          <ul className="estimate-honesty">
            <li>
              Ассистент — языковая модель (DeepSeek через OpenRouter), а не Артём. Он не называет цен и сроков и ничего
              не обещает от его имени.
            </li>
            <li>
              Сайт переписку не хранит: она живёт в этой вкладке и пропадает при перезагрузке. Текст уходит модели, а
              Артёму — только то, что вы сами отправите.
            </li>
            <li>
              Не пишите пароли, ключи и платёжные данные. Подробнее —{" "}
              <Link className="plain-link" href="/privacy">
                политика конфиденциальности
              </Link>
              .
            </li>
          </ul>
        </Reveal>
        <EstimateAssistant />
      </main>
      <Footer />
    </>
  );
}
