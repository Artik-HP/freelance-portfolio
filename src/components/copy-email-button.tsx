"use client";
import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  return (
    <>
      <button
        className="text-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setMessage("Адрес скопирован");
          } catch {
            setMessage("Не удалось скопировать. Выделите адрес вручную.");
          }
        }}
      >
        Скопировать email
      </button>
      <p role="status">{message}</p>
    </>
  );
}
