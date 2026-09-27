"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const pages = [
  { label: "Главная", href: "/", group: "Портфолио" },
  { label: "О себе", href: "/about", group: "Портфолио" },
  { label: "Услуги", href: "/services", group: "Портфолио" },
  { label: "Процесс работы", href: "/process", group: "Портфолио" },
  { label: "Резюме", href: "/resume", group: "Портфолио" },
  { label: "Контакты", href: "/contact", group: "Портфолио" },
  { label: "Навыки", href: "/skills", group: "Навыки" },
  { label: "Автоматизация и AI", href: "/automation", group: "Навыки" },
  { label: "Карта стека", href: "/stack", group: "Навыки" },
  { label: "Инструменты", href: "/tools", group: "Навыки" },
  { label: "Опыт", href: "/experience", group: "Навыки" },
  { label: "AI Lab", href: "/ai-lab", group: "Навыки" },
  { label: "Песочница", href: "/playground", group: "Навыки" },
  { label: "Код", href: "/code", group: "Навыки" },
  { label: "Сейчас", href: "/now", group: "Навыки" },
  { label: "Проект: Чистое пространство", href: "/projects/cleaning", group: "Проекты" },
  { label: "Проект: Форма и функция", href: "/projects/furniture", group: "Проекты" },
  { label: "Проект: Всё по порядку", href: "/projects/requests", group: "Проекты" },
  { label: "Демо: Чистое пространство", href: "/demos/cleaning", group: "Демонстрации" },
  { label: "Демо: Форма и функция", href: "/demos/furniture", group: "Демонстрации" },
  { label: "Демо: Всё по порядку", href: "/demos/requests", group: "Демонстрации" },
  { label: "Политика конфиденциальности", href: "/privacy", group: "Прочее" },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pages;
    return pages.filter(
      (p) => p.label.toLowerCase().includes(q) || p.href.includes(q),
    );
  }, [query]);

  function openPalette() {
    setOpen(true);
    setQuery("");
    setActive(0);
  }

  function closePalette() {
    setOpen(false);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) closePalette();
        else openPalette();
      } else if (e.key === "Escape") {
        closePalette();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  if (!open) {
    return (
      <button
        type="button"
        className="palette-trigger no-print"
        onClick={openPalette}
        aria-label="Открыть командную палитру"
      >
        <span>Поиск по сайту</span>
        <span className="mono palette-shortcut">⌘K</span>
      </button>
    );
  }

  return (
    <div className="palette-overlay" role="presentation" onClick={closePalette}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Быстрая навигация по сайту"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((v) => Math.min(v + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((v) => Math.max(v - 1, 0));
          } else if (e.key === "Enter" && results[active]) {
            e.preventDefault();
            go(results[active].href);
          }
        }}
      >
        <div className="palette-input-row">
          <span className="mono">/</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Куда перейти?"
            aria-label="Поиск по страницам сайта"
          />
          <span className="mono palette-esc">Esc</span>
        </div>
        <ul className="palette-list" role="listbox">
          {results.length === 0 && (
            <li className="palette-empty">Ничего не найдено</li>
          )}
          {results.map((p, i) => (
            <li key={p.href}>
              <button
                type="button"
                role="option"
                aria-selected={i === active}
                className={i === active ? "is-active" : ""}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(p.href)}
              >
                <span>{p.label}</span>
                <span className="mono palette-path">{p.href}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="palette-hint">
          <span>↑↓ навигация</span>
          <span>Enter открыть</span>
          <span>Esc закрыть</span>
        </div>
      </div>
    </div>
  );
}
