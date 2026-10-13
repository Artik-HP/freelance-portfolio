"use client";
import { useState } from "react";

// "Copy link to this product": the one honest action a demo product page has
// besides reading it.
export default function ShopCopyLink() {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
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
        Скопировать ссылку
      </button>
      <span className="shop-copy-status" role="status">
        {state === "done" ? "Ссылка скопирована" : state === "failed" ? "Не удалось скопировать" : ""}
      </span>
    </>
  );
}
