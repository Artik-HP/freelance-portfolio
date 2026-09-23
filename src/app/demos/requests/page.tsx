"use client";
import { useState, type FormEvent } from "react";
import DemoShell from "@/components/demo-shell";
import { useLocal } from "@/components/use-local";
type Row = {
  id: string;
  name: string;
  service: string;
  amount: number;
  status: string;
  date: string;
};
const statuses = ["Новая", "В работе", "Завершена"];
function validDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}
const initial: Row[] = [
  {
    id: "demo-1",
    name: "Анна (пример)",
    service: "Лендинг",
    amount: 8000,
    status: "В работе",
    date: "2026-09-20",
  },
  {
    id: "demo-2",
    name: "Марк (пример)",
    service: "Каталог",
    amount: 14000,
    status: "Новая",
    date: "2026-09-21",
  },
  {
    id: "demo-3",
    name: "Елена (пример)",
    service: "Адаптивная вёрстка",
    amount: 3500,
    status: "Завершена",
    date: "2026-09-22",
  },
];
function valid(v: unknown): v is Row[] {
  return (
    Array.isArray(v) &&
    new Set(v.map((x) => x?.id)).size === v.length &&
    v.every(
      (x) =>
        x &&
        typeof x.id === "string" &&
        typeof x.name === "string" &&
        typeof x.service === "string" &&
        Number.isFinite(x.amount) &&
        x.amount >= 0 &&
        x.amount <= 10000000 &&
        statuses.includes(x.status) &&
        typeof x.date === "string" &&
        validDate(x.date),
    )
  );
}
export default function Requests() {
  const [pending, setPending] = useState<string | null>(null);
  const [rows, save, storageWarning] = useLocal(
    "portfolio-requests-v1",
    initial,
    valid,
  );
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("Все"),
    [editing, setEditing] = useState<string | null>(null),
    [name, setName] = useState(""),
    [service, setService] = useState(""),
    [amount, setAmount] = useState(""),
    [date, setDate] = useState(""),
    [status, setStatus] = useState("Новая"),
    [notice, setNotice] = useState("");
  function persist(next: Row[]) {
    const ok = save(next);
    setNotice(
      ok
        ? "Изменения сохранены"
        : "Хранилище недоступно. Изменения не сохранены.",
    );
    return ok;
  }
  function clear() {
    setEditing(null);
    setName("");
    setService("");
    setAmount("");
    setDate("");
    setStatus("Новая");
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (
      !name.trim() ||
      !service.trim() ||
      !amount.trim() ||
      Number(amount) < 0 ||
      Number(amount) > 10000000 ||
      !validDate(date) ||
      !Number.isFinite(Number(amount))
    )
      return;
    const row = {
      id: editing ?? crypto.randomUUID(),
      name: name.trim(),
      service: service.trim(),
      amount: Number(amount),
      status,
      date,
    };
    if (
      persist(
        editing
          ? rows.map((r) => (r.id === editing ? row : r))
          : [...rows, row],
      )
    )
      clear();
  }
  const filtered = rows.filter(
    (r) =>
      (filter === "Все" || r.status === filter) &&
      (r.name + " " + r.service).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <DemoShell title="Всё по порядку" theme="requests-theme">
      <p className="lead">Заявки и работа над ними — в одном месте.</p>
      <p className="notice">
        Демонстрация. Только вымышленные данные: они хранятся в этом браузере и
        могут быть удалены при его очистке.
      </p>
      {storageWarning && (
        <p className="notice" role="alert">
          {storageWarning}
        </p>
      )}
      <div className="stats">
        <div>
          <span>Всего заявок</span>
          <strong>{rows.length}</strong>
        </div>
        <div>
          <span>В работе</span>
          <strong>{rows.filter((r) => r.status === "В работе").length}</strong>
        </div>
        <div>
          <span>Сумма всех заявок</span>
          <strong>
            {rows.reduce((s, r) => s + r.amount, 0).toLocaleString("ru-RU")} ₴
          </strong>
        </div>
      </div>
      <p className="muted">
        Показатели учитывают все заявки, независимо от фильтров.
      </p>
      {pending && (
        <div className="notice" role="alert">
          <p>
            {pending === "reset"
              ? "Заменить все заявки исходными демоданными?"
              : `Удалить заявку «${rows.find((r) => r.id === pending)?.name}»?`}
          </p>
          <div className="actions">
            <button
              className="button"
              onClick={() => {
                if (
                  persist(
                    pending === "reset"
                      ? initial
                      : rows.filter((r) => r.id !== pending),
                  )
                ) {
                  if (pending === "reset" || editing === pending) clear();
                  setPending(null);
                }
              }}
            >
              Подтвердить
            </button>
            <button className="text-button" onClick={() => setPending(null)}>
              Отменить
            </button>
          </div>
        </div>
      )}
      <div className="request-layout">
        <form onSubmit={submit} className="request-form">
          <h2>{editing ? "Редактировать заявку" : "Новая заявка"}</h2>
          <label>
            Имя клиента
            <input
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Услуга
            <input
              required
              maxLength={120}
              value={service}
              onChange={(e) => setService(e.target.value)}
            />
          </label>
          <label>
            Сумма, ₴
            <input
              required
              type="number"
              min="0"
              max="10000000"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </label>
          <label>
            Дата
            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            Статус
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button className="button" type="submit">
            {editing ? "Сохранить" : "Добавить заявку"}
          </button>
          {editing && (
            <button className="text-button" type="button" onClick={clear}>
              Отмена
            </button>
          )}
          <p role="status">{notice}</p>
        </form>
        <section>
          <div className="filters request-filters">
            <label>
              Поиск
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Клиент или услуга"
              />
            </label>
            <label>
              Статус заявки
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {["Все", ...statuses].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="request-list">
            {filtered.map((r) => (
              <article className="request-row" key={r.id}>
                <div>
                  <h3>{r.name}</h3>
                  <p>
                    {r.service} · {r.date}
                  </p>
                </div>
                <div>
                  <strong>{r.amount.toLocaleString("ru-RU")} ₴</strong>
                  <span className="badge">{r.status}</span>
                </div>
                <div className="row-actions">
                  <button
                    onClick={() => {
                      setEditing(r.id);
                      setName(r.name);
                      setService(r.service);
                      setAmount(String(r.amount));
                      setDate(r.date);
                      setStatus(r.status);
                    }}
                  >
                    Изменить
                  </button>
                  <button
                    className="danger"
                    onClick={() => {
                      setPending(r.id);
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </article>
            ))}
          </div>
          {!filtered.length && <p className="empty">Заявки не найдены.</p>}
          <button
            className="text-button"
            onClick={() => {
              setPending("reset");
            }}
          >
            Сбросить демоданные
          </button>
        </section>
      </div>
    </DemoShell>
  );
}
