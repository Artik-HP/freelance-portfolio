"use client";
import { useState } from "react";
import Image from "next/image";
import DemoShell from "@/components/demo-shell";
import { useLocal } from "@/components/use-local";
const products = [
  ["Кресло Контур", "Кресла", 6400],
  ["Кресло Тихо", "Кресла", 8200],
  ["Кресло Линия", "Кресла", 5100],
  ["Кресло Мягко", "Кресла", 9900],
  ["Стол Круг", "Столы", 4500],
  ["Стол Ритм", "Столы", 7200],
  ["Стол Опора", "Столы", 11200],
  ["Стол Мини", "Столы", 3200],
  ["Стеллаж Сетка", "Хранение", 6800],
  ["Тумба Грань", "Хранение", 3900],
  ["Комод Горизонт", "Хранение", 12400],
  ["Полка Штрих", "Хранение", 1800],
].map(([name, category, price], id) => ({
  id,
  name: String(name),
  category: String(category),
  price: Number(price),
}));
const validIds = (v: unknown): v is number[] =>
  Array.isArray(v) && v.every((n) => Number.isInteger(n) && n >= 0 && n < 12);
export default function Furniture() {
  const [q, setQ] = useState(""),
    [category, setCategory] = useState("Все"),
    [max, setMax] = useState("15000"),
    [sort, setSort] = useState("up"),
    [only, setOnly] = useState(false),
    [notice, setNotice] = useState("");
  const [favorites, save, storageWarning] = useLocal(
    "portfolio-favorites-v1",
    [],
    validIds,
  );
  const validPrice =
    max === "" ||
    (Number.isFinite(Number(max)) &&
      Number(max) >= 0 &&
      Number(max) <= 10000000);
  const list = products
    .filter(
      (p) =>
        validPrice &&
        p.name.toLowerCase().includes(q.trim().toLowerCase()) &&
        (category === "Все" || p.category === category) &&
        (max === "" || p.price <= Number(max)) &&
        (!only || favorites.includes(p.id)),
    )
    .sort((a, b) => (sort === "up" ? a.price - b.price : b.price - a.price));
  return (
    <DemoShell title="Форма и функция" theme="furniture-theme">
      <p className="lead">
        Мебель для пространства, в котором хочется остаться.
      </p>
      <p className="muted">Учебный ассортимент. Без покупки и оплаты.</p>
      {storageWarning && (
        <p className="notice" role="alert">
          {storageWarning}
        </p>
      )}
      <div className="filters">
        <label>
          Поиск
          <input
            placeholder="Название товара"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label>
          Категория
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {["Все", "Кресла", "Столы", "Хранение"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Цена до, ₴
          <input
            type="number"
            min="0"
            max="10000000"
            aria-invalid={!validPrice}
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </label>
        <label>
          Сортировка
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="up">Сначала дешевле</option>
            <option value="down">Сначала дороже</option>
          </select>
        </label>
      </div>
      {!validPrice && (
        <p role="alert">
          Укажите цену от 0 до 10 000 000 ₴ или оставьте поле пустым.
        </p>
      )}
      <div className="catalog-toolbar">
        <label className="check">
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => setOnly(e.target.checked)}
          />
          Избранное ({favorites.length})
        </label>
        <button
          className="text-button"
          onClick={() => {
            setQ("");
            setCategory("Все");
            setMax("15000");
            setSort("up");
            setOnly(false);
          }}
        >
          Сбросить фильтры
        </button>
        <span>Найдено: {list.length}</span>
      </div>
      <p role="status">{notice}</p>
      <div className="product-grid">
        {list.map((p) => (
          <article className="product-card" key={p.id}>
            <div className={"product-art art-" + (p.id % 3)}>
              <span>{p.category}</span>
              <Image
                src={
                  p.category === "Кресла"
                    ? "/illustrations/chair.svg"
                    : p.category === "Столы"
                      ? "/illustrations/table.svg"
                      : "/illustrations/storage.svg"
                }
                alt={"Схематичная иллюстрация: " + p.name}
                width={240}
                height={140}
              />
              <span>КОЛЛЕКЦИЯ / ФОРМА</span>
            </div>
            <div className="product-info">
              <h2>{p.name}</h2>
              <p>{p.price.toLocaleString("ru-RU")} ₴</p>
              <button
                aria-pressed={favorites.includes(p.id)}
                aria-label={
                  (favorites.includes(p.id)
                    ? "Убрать из избранного: "
                    : "В избранное: ") + p.name
                }
                onClick={() => {
                  if (
                    !save(
                      favorites.includes(p.id)
                        ? favorites.filter((x) => x !== p.id)
                        : [...favorites, p.id],
                    )
                  )
                    setNotice(
                      "Хранилище браузера недоступно. Не удалось сохранить избранное.",
                    );
                }}
              >
                {favorites.includes(p.id) ? "♥" : "♡"}
              </button>
            </div>
          </article>
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <h2>Ничего не найдено</h2>
          <p>Попробуйте изменить запрос или сбросить фильтры.</p>
        </div>
      )}
      <p className="asset-credit">
        Иллюстрации созданы для этой демонстрации. Формы схематичные и не
        являются фотографиями товаров.
      </p>
    </DemoShell>
  );
}
