"use client";
import { useState } from "react";
import { useLocale } from "@/components/locale-link";
import { shopCopy } from "@/content/shop-i18n";

// "Copy link to this product": the one honest action a demo product page has
// besides reading it.
export default function ShopCopyLink() {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const t = shopCopy[useLocale()].product;
  return (
    <>
      <button
        type="button"
        className="shop-ghost-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setState("done");
          } catch {
            setState("failed");
          }
        }}
      >
        {t.copy}
      </button>
      <span className="shop-copy-status" role="status">
        {state === "done" ? t.copied : state === "failed" ? t.copyFailed : ""}
      </span>
    </>
  );
}
