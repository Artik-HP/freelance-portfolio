import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import ShopCategoryTile from "@/components/shop-category-tile";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import { toCardData } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import {
  getProductsByCategory,
  getShopBrand,
  getShopCategories,
  getShopHeroImage,
  getShopProducts,
} from "@/content/shop-locale";
import { getLocale, pageMetadata } from "@/i18n/server";
import { getSiteUrl } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = shopCopy[locale].home;
  const hero = getShopHeroImage(locale);
  const base = pageMetadata(locale, "/shop", { title: t.metaTitle, description: t.metaDescription });
  return {
    ...base,
    // Relative image URLs need metadataBase, which the root layout sets only once
    // SITE_URL is configured — until then there are no social previews.
    openGraph: getSiteUrl()
      ? {
          ...base.openGraph,
          title: t.ogTitle,
          description: t.metaDescription,
          images: [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }],
        }
      : base.openGraph,
  };
}

export default async function ShopHome({ params }: PageProps<"/[lang]/shop">) {
  const locale = await getLocale(params);
  const t = shopCopy[locale];
  const brand = getShopBrand(locale);
  const products = getShopProducts(locale);
  const categories = getShopCategories(locale);
  const hero = getShopHeroImage(locale);
  const bestsellers = products.filter((p) => p.badge === "bestseller").map(toCardData);
  const novelties = products.filter((p) => p.badge === "new").map(toCardData);
  // What a visitor can verify by clicking around: the numbers come from the data.
  const facts = t.home.facts(products.length, categories.length, products.length * 3);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active="home" locale={locale} />

        <section className="shop-hero" aria-labelledby="shop-title">
          <div className="shop-hero-copy">
            <span className="shop-badge">{t.demoBadge}</span>
            <h1 id="shop-title" translate="no">
              {brand.name}
            </h1>
            <p className="lead">{brand.tagline}.</p>
            <p>{brand.lede}</p>
            <div className="actions">
              <Link className="button" href="/shop/catalog">
                {t.home.openCatalog}
              </Link>
              <Link className="plain-link" href="/shop/about">
                {t.home.about}
              </Link>
            </div>
            <ul className="shop-facts" aria-label={t.home.factsLabel}>
              {facts.map(([value, label]) => (
                <li key={label}>
                  <strong>{value}</strong> {label}
                </li>
              ))}
            </ul>
            <div className="shop-disclaimer">{brand.disclaimer}</div>
          </div>
          <div className="shop-hero-art">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              sizes="(max-width: 900px) 92vw, 600px"
              preload
            />
          </div>
        </section>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.home.categoriesEyebrow}</p>
              <h2>{t.home.categoriesTitle}</h2>
            </div>
            <Link className="plain-link" href="/shop/catalog">
              {t.allCatalog}
            </Link>
          </div>
          <div className="shop-category-grid">
            {categories.map((c) => (
              <ShopCategoryTile key={c.slug} category={c} locale={locale} count={getProductsByCategory(c.slug, locale).length} />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.home.bestEyebrow}</p>
              <h2>{t.home.bestTitle}</h2>
            </div>
            <Link className="plain-link" href="/shop/catalog">
              {t.home.allProducts(products.length)}
            </Link>
          </div>
          <div className="shop-grid">
            {bestsellers.map((p) => (
              <ShopProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.home.newEyebrow}</p>
              <h2>{t.home.newTitle}</h2>
            </div>
          </div>
          <div className="shop-grid shop-grid-4">
            {novelties.map((p) => (
              <ShopProductCard key={p.slug} product={p} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.home.insideEyebrow}</p>
              <h2>{t.home.insideTitle}</h2>
            </div>
          </div>
          <div className="shop-inside">
            {t.home.inside.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                {/* odd parts are file names and identifiers */}
                <p>{item.parts.map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}</p>
              </article>
            ))}
          </div>
          <p className="shop-inside-note">
            {t.home.note}{" "}
            <Link className="plain-link" href="/order">
              {t.home.noteLink}
            </Link>
            .
          </p>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
