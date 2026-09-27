"use client";
import { useEffect, useRef } from "react";

// Scroll-reveal wrapper. The server renders plain, fully visible content;
// after hydration the wrapper is hidden (.reveal) and shown again
// (.reveal-visible) once it scrolls into view — its children then rise in
// one by one (stagger lives in globals.css, "MOTION SYSTEM").
//
// Both classes are toggled through classList instead of React state: the
// className prop never changes, so React never re-renders this node and
// never wipes a class the effect added. Skipped for prefers-reduced-motion.
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.classList.add("reveal");
    // Trigger on the block's top edge entering the lower part of the screen,
    // not on a share of its area: a block taller than a few screens (e.g. the
    // skills list on a phone) can never be 12% visible and would stay hidden.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("reveal-visible");
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className || undefined}>
      {children}
    </div>
  );
}
