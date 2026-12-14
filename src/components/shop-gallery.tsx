"use client";
import { useState } from "react";
import Image from "next/image";
import { useLocale } from "@/components/locale-link";
import type { ShopImage } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";

// Product gallery: one large picture and a row of thumbnails. All the pictures
// sit stacked in the large frame and only the chosen one is visible, so
// switching is instant (they are already loaded) and crossfades.
export default function ShopGallery({ images, hue }: { images: ShopImage[]; hue: number }) {
  const [index, setIndex] = useState(0);
  const t = shopCopy[useLocale()].product;
  return (
    <div className="shop-gallery" style={{ "--hue": hue } as React.CSSProperties}>
      <div className="shop-gallery-main">
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 900px) 92vw, 560px"
            className={"shop-gallery-img" + (i === index ? " is-active" : "")}
            aria-hidden={i === index ? undefined : true}
            // the first picture is the page's largest element: fetch it first
            {...(i === 0 ? { preload: true } : {})}
          />
        ))}
      </div>
      <div className="shop-gallery-thumbs" role="group" aria-label={t.galleryLabel}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={"shop-gallery-thumb" + (i === index ? " is-active" : "")}
            aria-pressed={i === index}
            aria-label={t.show(img.label)}
            onClick={() => setIndex(i)}
          >
            <span className="shop-gallery-thumb-frame">
              <Image src={img.src} alt="" fill sizes="96px" />
            </span>
            <span className="shop-gallery-thumb-label">{img.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
