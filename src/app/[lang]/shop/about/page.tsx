import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import ShopNav from "@/components/shop-nav";
import { shopCopy } from "@/content/shop-i18n";
import { getShopBrand, getShopCategories, getShopProducts } from "@/content/shop-locale";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/about">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = shopCopy[locale].about;
  return pageMetadata(locale, "/shop/about", { title: t.metaTitle, description: t.metaDescription });
}

/** Odd parts are file names and commands, shown as code. */
function withCode(parts: string[]) {
  return parts.map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

export default async function ShopAbout({ params }: PageProps<"/[lang]/shop/about">) {
  const locale = await getLocale(params);
  const t = shopCopy[locale];
  const brand = getShopBrand(locale);
  return (
    <>
      <Header />
      <main data-page="shop" className="case section page-intro shop-page">
        <ShopNav active="about" locale={locale} />
        <nav className="shop-breadcrumb" aria-label={t.breadcrumb}>
          <Link href="/shop">{t.shop}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.about.title}</span>
        </nav>
        <Reveal>
          <span className="shop-badge">{t.demoBadge}</span>
          <h1>
            {t.about.title} <span translate="no">{brand.name}</span>
          </h1>
          <p className="lead">{brand.tagline}.</p>
        </Reveal>
        <div className="stack">
          <Reveal className="shop-about-story">
            <p>{brand.story}</p>
            <p>{withCode(t.about.purpose(getShopProducts(locale).length, getShopCategories(locale).length))}</p>
          </Reveal>
          <Reveal className="shop-about-story">
            <h2>{t.about.imagesTitle}</h2>
            <p>{withCode(t.about.images1)}</p>
            <p>{withCode(t.about.images2)}</p>
          </Reveal>
          <Reveal className="shop-about-story">
            <h2>{t.about.notWorkingTitle}</h2>
            <p>{brand.disclaimer}</p>
            <p>
              {t.about.notWorking}{" "}
              <Link className="plain-link" href="/order#contacts">
                {t.about.contacts}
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
