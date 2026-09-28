import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import { shopBrand } from "@/content/shop";

export const metadata = {
  title: "О магазине",
  description: "Что такое демо-магазин Lumora, зачем он в портфолио и что здесь по-настоящему не работает.",
};

export default function ShopAbout() {
  return (
    <>
      <Header />
      <main data-page="shop" className="case section page-intro">
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>О магазине</span>
        </nav>
        <Reveal>
          <span className="shop-badge">Демонстрационный проект</span>
          <h1>О магазине {shopBrand.name}</h1>
          <p className="lead">{shopBrand.tagline}.</p>
        </Reveal>
        <div className="stack">
          <Reveal className="shop-about-story">
            <p>{shopBrand.story}</p>
            <p>
              Задача раздела — показать, как устроен реальный интернет-магазин на Next.js: каталог
              с фильтрами, страницы категорий и товаров, сгенерированные из одного файла данных, а
              не написанные вручную по отдельности (см. src/content/shop.ts и{" "}
              <code>generateStaticParams</code> в страницах категорий и товаров).
            </p>
          </Reveal>
          <Reveal>
            <h2>Что здесь по-настоящему не работает</h2>
            <p>{shopBrand.disclaimer}</p>
            <p>
              На сайте нет корзины, оформления заказа и приёма оплаты — это сознательное
              ограничение, не недоделка: страница демонстрирует каталог, а не процесс покупки.
              Если вам нужен именно рабочий интернет-магазин с оплатой, это можно обсудить в{" "}
              <Link className="plain-link" href="/contact">
                контактах
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
