"use client";
import { useState } from "react";
import DemoShell from "@/components/demo-shell";
export default function Cleaning() {
  const [area, setArea] = useState("50"),
    [rate, setRate] = useState("40"),
    [windows, setWindows] = useState(false),
    [oven, setOven] = useState(false);
  const n = Number(area);
  const valid =
    area.trim() !== "" && Number.isFinite(n) && n >= 10 && n <= 1000;
  const total = n * Number(rate) + (windows ? 600 : 0) + (oven ? 350 : 0);
  return (
    <DemoShell title="Чистое пространство">
      <div className="cleaning-intro">
        <p className="eyebrow">УБОРКА ДОМА БЕЗ ЛИШНИХ ЗАБОТ</p>
        <h2>
          Больше времени
          <br />
          для важного.
        </h2>
        <p>
          Выберите подходящий формат уборки и узнайте предварительную стоимость.
        </p>
      </div>
      <div className="calculator">
        <section>
          <p className="eyebrow">ПРОЗРАЧНЫЙ РАСЧЁТ</p>
          <h2>Сколько стоит чистота?</h2>
          <label>
            Площадь, м²
            <input
              type="number"
              min="10"
              max="1000"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          </label>
          <label>
            Тип уборки
            <select value={rate} onChange={(e) => setRate(e.target.value)}>
              <option value="40">Поддерживающая — 40 ₴/м²</option>
              <option value="70">Генеральная — 70 ₴/м²</option>
              <option value="100">После ремонта — 100 ₴/м²</option>
            </select>
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={windows}
              onChange={(e) => setWindows(e.target.checked)}
            />
            Мытьё окон — 600 ₴
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={oven}
              onChange={(e) => setOven(e.target.checked)}
            />
            Чистка духовки — 350 ₴
          </label>
        </section>
        <aside className="estimate" aria-live="polite">
          <p>Предварительная стоимость</p>
          <strong>{valid ? total.toLocaleString("ru-RU") + " ₴" : "—"}</strong>
          {valid ? (
            <p>
              {area} м² × {rate} ₴{windows ? " + окна 600 ₴" : ""}
              {oven ? " + духовка 350 ₴" : ""}
            </p>
          ) : (
            <p role="alert">Введите площадь от 10 до 1000 м².</p>
          )}
          <hr />
          <p>
            Демонстрационные тарифы. Расчёт не является заказом; данные никуда
            не отправляются.
          </p>
        </aside>
      </div>
      <section className="demo-section">
        <h2>Как это работает</h2>
        <div className="three-cols">
          <p>
            <b>01 / Выберите уборку</b>
            <br />
            Укажите площадь и дополнительные услуги.
          </p>
          <p>
            <b>02 / Посмотрите расчёт</b>
            <br />
            Стоимость обновится автоматически.
          </p>
          <p>
            <b>03 / Уточните детали</b>
            <br />В реальном заказе состав работ согласуется отдельно.
          </p>
        </div>
        <details>
          <summary>Что входит в поддерживающую уборку?</summary>
          <p>
            В демонстрационном тарифе: полы, доступные поверхности, кухня и
            санузел.
          </p>
        </details>
        <details>
          <summary>Можно ли оформить заказ?</summary>
          <p>
            Это учебная демонстрация калькулятора. Реальные заказы не
            принимаются.
          </p>
        </details>
      </section>
    </DemoShell>
  );
}
