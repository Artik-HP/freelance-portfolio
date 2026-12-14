"use client";
import { useState } from "react";
import { useLocale } from "@/components/locale-link";
import { orderCopy } from "@/content/pages/order";

export default function CopyEmailButton({ email }: { email: string }) {
  const t = orderCopy[useLocale()].copyEmail;
  const [message, setMessage] = useState("");
  return (
    <>
      <button
        className="text-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setMessage(t.done);
          } catch {
            setMessage(t.failed);
          }
        }}
      >
        {t.button}
      </button>
      <p role="status">{message}</p>
    </>
  );
}
