"use client";
import { useEffect, useRef } from "react";

// A soft light that eases toward the mouse position, mounted once in the
// root layout. Skips entirely on touch devices (no real cursor to follow)
// and when the visitor asked for reduced motion — this is decoration, not
// something anyone should be forced to sit through.
//
// Performance: position is written straight to the DOM via a ref on every
// animation frame, never through React state — a re-render per mouse pixel
// would be the actual performance problem here, not the effect itself.
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const node = ref.current;
    if (!node) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let raf: number | null = null;

    function step() {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      node!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
      }
    }

    function onMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      node!.style.opacity = "1";
      if (raf === null) raf = requestAnimationFrame(step);
    }
    function onLeave() {
      node!.style.opacity = "0";
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-glow no-print" aria-hidden="true" />;
}
