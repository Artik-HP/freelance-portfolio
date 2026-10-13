"use client";
import { useEffect, useRef } from "react";

// Counts a stat like "03" or "100%" up from zero the first time it scrolls
// into view. The real value is always what the server renders (and what a
// screen reader gets via the sr-only copy); the animated digits are purely
// visual and are left untouched for prefers-reduced-motion. They are also
// translate="no": digits need no translating, and a translator must not
// snapshot a half-counted number and write it back as the final value.
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, digits, suffix] = match;
    const to = parseInt(digits, 10);
    const pad = digits.startsWith("0") ? digits.length : 0; // keep "03" looking like "03"
    const format = (n: number) => String(n).padStart(pad, "0") + suffix;

    el.textContent = format(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = t < 1 ? format(Math.round(to * eased)) : value;
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true" translate="no">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
