"use client";
import { useState } from "react";
import Image from "next/image";
import Link, { useLocale } from "@/components/locale-link";
import type { ShopCardData } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { formatPrice, getProductImages, getShopCategory } from "@/content/shop-locale";

// Product card: picture, category, name, price. On hover (or keyboard focus)
// the picture crossfades to the close-up shot — but that second picture is only
// requested the first time the card is pointed at, so a catalogue of 30 cards
// doesn't download 30 pictures nobody asked to see (and phones never do).
export default function ShopProductCard({
  product,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px",
  eager = false,
}: {
  product: ShopCardData;
  sizes?: string;
  eager?: boolean;
}) {
  const locale = useLocale();
  const category = getShopCategory(product.category, locale);
  const [main, hover] = getProductImages(product, locale);
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const arm = () => setArmed(true);

  return (
    <Link
      href={`/shop/product/${product.slug}`}
      className="shop-card"
      style={{ "--hue": product.hue } as React.CSSProperties}
      onPointerEnter={arm}
      onFocus={arm}
    >
      <div className="shop-card-media">
        {/* alt="": the name, price and category beside the picture already say what it is */}
        <Image src={main.src} alt="" fill sizes={sizes} className="shop-card-img" loading={eager ? "eager" : "lazy"} />
        {armed && (
          <Image
            src={hover.src}
            alt=""
            fill
            sizes={sizes}
            className={"shop-card-img shop-card-img-alt" + (ready ? " is-ready" : "")}
            onLoad={() => setReady(true)}
          />
        )}
        {product.badge && <span className="shop-card-badge">{shopCopy[locale].badges[product.badge]}</span>}
      </div>
      <div className="shop-card-body">
        {category && <p className="shop-card-category">{category.shortTitle}</p>}
        <h3>{product.name}</h3>
        <p className="shop-card-desc">{product.shortDescription}</p>
        <div className="shop-card-footer">
          <span className="shop-card-price">{formatPrice(product.price, locale)}</span>
          <span className="shop-card-volume">{product.volume}</span>
        </div>
      </div>
    </Link>
  );
}
