"use client";
import { useSyncExternalStore } from "react";
const event = "portfolio-storage";
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(event, callback);
  };
}
export function useLocal<T>(
  key: string,
  initial: T,
  validate: (v: unknown) => v is T,
) {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return "__storage_unavailable__";
      }
    },
    () => null,
  );
  let value = initial;
  let storageWarning =
    raw === "__storage_unavailable__"
      ? "Хранилище браузера недоступно. Сохранение изменений невозможно."
      : "";
  try {
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (validate(parsed)) value = parsed;
      else
        storageWarning =
          "Сохранённые данные повреждены. Показаны исходные демоданные; новое сохранение заменит повреждённую запись.";
    }
  } catch {
    if (!storageWarning)
      storageWarning =
        "Сохранённые данные повреждены. Показаны исходные демоданные; новое сохранение заменит повреждённую запись.";
  }
  function save(next: T) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(event));
      return true;
    } catch {
      return false;
    }
  }
  return [value, save, storageWarning] as const;
}
