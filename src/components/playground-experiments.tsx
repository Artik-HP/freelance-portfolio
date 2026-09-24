"use client";
import { useRef, useState } from "react";

export function MagneticButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <button
      ref={ref}
      type="button"
      className="magnetic-button"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setPos({ x: x * 0.35, y: y * 0.35 });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      Наведи на меня
    </button>
  );
}

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="cursor-glow-panel"
      onMouseMove={(e) => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--x", e.clientX - rect.left + "px");
        node.style.setProperty("--y", e.clientY - rect.top + "px");
      }}
    >
      <span>двигай курсором здесь</span>
    </div>
  );
}

export function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="tilt-card"
      onMouseMove={(e) => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        node.style.transform = `perspective(600px) rotateX(${py * -10}deg) rotateY(${px * 10}deg)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      <span className="mono">{"<Card tilt />"}</span>
      <p>3D-наклон следует за курсором.</p>
    </div>
  );
}

export function GradientGenerator() {
  const [angle, setAngle] = useState(135);
  const [from, setFrom] = useState("#5b8cff");
  const [to, setTo] = useState("#a78bfa");
  const [copied, setCopied] = useState(false);
  const css = `background: linear-gradient(${angle}deg, ${from}, ${to});`;
  return (
    <div className="gradient-gen">
      <div
        className="gradient-gen-preview"
        style={{ background: `linear-gradient(${angle}deg, ${from}, ${to})` }}
      />
      <div className="gradient-gen-controls">
        <label>
          Угол {angle}°
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
          />
        </label>
        <label>
          <input
            type="color"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-label="Первый цвет градиента"
          />
        </label>
        <label>
          <input
            type="color"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-label="Второй цвет градиента"
          />
        </label>
        <button
          type="button"
          className="text-button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(css);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? "Скопировано" : "Скопировать CSS"}
        </button>
      </div>
      <code className="mono gradient-gen-code">{css}</code>
    </div>
  );
}
