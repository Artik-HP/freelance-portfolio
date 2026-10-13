import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import ShopNav from "@/components/shop-nav";
import { shopBrand, shopCategories, shopProducts } from "@/content/shop";

export const metadata = {
  title: "О магазине",
  description: "Что такое демо-магазин Lumora, зачем он в портфолио, как сделаны его картинки и что здесь по-настоящему не работает.",
};

export default function ShopAbout() {
  return (
    <>
      <Header />
      <main data-page="shop" className="case section page-intro shop-page">
        <ShopNav active="about" />
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>О магазине</span>
        </nav>
        <Reveal>
          <span className="shop-badge">Демонстрационный проект</span>
          <h1>
            О магазине <span translate="no">{shopBrand.name}</span>
          </h1>
          <p className="lead">{shopBrand.tagline}.</p>
        </Reveal>
        <div className="stack">
          <Reveal className="shop-about-story">
            <p>{shopBrand.story}</p>
            <p>
              Задача раздела — показать, как устроен реальный интернет-магазин на Next.js: каталог с поиском и
              фильтрами, страницы категорий и товаров, сгенерированные из одного файла данных, а не написанные вручную
              по отдельности (см. <code>src/content/shop.ts</code> и <code>generateStaticParams</code> в страницах
              категорий и товаров). Сейчас в нём {shopProducts.length} товаров в {shopCategories.length} категориях —
              вместе с витриной, каталогом и этой страницей это 39 статических страниц.
            </p>
          </Reveal>
          <Reveal className="shop-about-story">
            <h2>Откуда картинки</h2>
            <p>
              Это не фотографии и не результат нейросети. Каждая упаковка собрана кодом: профили вращения для
              баночек, флаконов и тюбиков, стекло с преломлением, жидкость, золотые колпачки, подписи на этикетках.
              Свет и тени считаются как в настоящей студии — картинка усредняется из десятков кадров с чуть
              смещённым источником света и объективом, отсюда мягкие тени и размытый фон. Всё это лежит в{" "}
              <code>scripts/shop-art</code> и пересобирается командой <code>npm run shop-art</code>.
            </p>
            <p>
              У каждого товара три кадра: общий вид, крупный план и рядом с коробкой (у наборов — сверху). Фон страниц
              магазина тоже нарисован кодом, а не взят из стока; откуда что взято на всём сайте — в{" "}
              <code>public/SOURCES.md</code>.
            </p>
          </Reveal>
          <Reveal className="shop-about-story">
            <h2>Что здесь по-настоящему не работает</h2>
            <p>{shopBrand.disclaimer}</p>
            <p>
              На сайте нет корзины, оформления заказа и приёма оплаты — это сознательное ограничение, не недоделка:
              раздел показывает каталог, а не процесс покупки. Если вам нужен именно рабочий интернет-магазин с
              оплатой, это можно обсудить в{" "}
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
