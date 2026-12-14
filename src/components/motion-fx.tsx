"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// One global "motion layer", mounted once in the root layout. Pages stay
// server components with plain class names; this component finds the right
// elements by selector and drives them:
//
//   - magnetic buttons: they lean toward the cursor on hover and spring back
//   - 3D tilt + glare on cards (writes --rx/--ry/--gx/--gy, CSS does the rest)
//   - click ripple on pill/gradient buttons
//   - a cursor ring that grows over anything clickable
//   - a scroll progress bar
//   - a "decode" effect on the // EYEBROW labels and the header logo
//
// Performance: one pointermove listener for the whole document, all DOM
// writes batched into a single requestAnimationFrame, and the loop stops as
// soon as nothing is moving. Movement is written straight to inline styles
// (never React state) — same reasoning as cursor-glow.tsx.
//
// Accessibility: everything here is skipped for prefers-reduced-motion, and
// the pointer effects only run on real mouse/trackpad devices.

const MAGNET = [
  ".button",
  ".nav-resume",
  ".nav-contact",
  ".hero-badge",
  ".palette-trigger",
  ".chat-widget-trigger",
  ".section-tab",
  ".preview-bottom a",
  ".text-button",
  ".plain-link",
  ".header nav a",
  ".header .brand",
  ".social-links a",
  ".skills-chip",
].join(",");
const TILT =
  ".hero-work, .stat-card, .project-cover, .service-card, .resume-skill-card, .tool-group, .contact-card, .skill-card, .skill-source";
const RIPPLE = ".button, .nav-resume, .nav-contact, .section-tab, .hero-badge, .skills-chip";
const CLICKABLE = "a, button, summary, select, label, [role='button'], [role='option']";
const TEXT_INPUT = "input:not([type='range']):not([type='color']), textarea";
// The noise letters match the page's alphabet: Cyrillic headings flicker
// through Cyrillic, English ones through Latin (read from <html lang>).
const GLYPHS: Record<string, string> = {
  ru: "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ0123456789/<>_#*+",
  uk: "АБВГДЕЄЖЗИІЇКЛМНОПРСТУФХЦЧШЩЮЯ0123456789/<>_#*+",
  en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#*+",
};
const glyphsForPage = () => GLYPHS[document.documentElement.lang] ?? GLYPHS.ru;
// Characters the decode effect leaves alone (spaces and punctuation).
const KEEP = /[\s.,:;!?·—\-/()«»]/;

type Spring = { x: number; y: number; vx: number; vy: number; tx: number; ty: number };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Plays a "decode" animation — random glyphs that resolve back to the real
// text left to right — on throw-away ghost elements, never on the page's own
// text nodes.
//
// Why: anything that reads the page while it animates (a browser translator,
// an extension, a crawler) takes the random glyphs for content. A translator
// answers asynchronously and writes its snapshot back *after* the animation
// has ended, so the label would stay scrambled for good ("ОТ ИДЕИ ДЗ ОС<ИУЦЩ").
// So each real text node is emptied for the duration and a ghost sits in front
// of it: translate="no" keeps translators away from the ghost, aria-hidden keeps
// the noise away from screen readers. The ghost is deliberately not a <span> —
// `.brand span` in globals.css would paint it with the logo gradient.
//
// A ghost that has letters in it is also held to the width of the text it
// stands in for (clipped, not stretched). Random glyphs are wider or narrower
// than the real ones, and without this the logo grew by ~45px while it played:
// the text after it slid sideways and the header, which has no spare room,
// dropped its last link onto a second row.
const scrambling = new WeakSet<Element>();
function scramble(el: HTMLElement, duration = 750) {
  const glyphs = glyphsForPage();
  if (scrambling.has(el)) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  const originals = nodes.map((n) => n.data);
  const total = originals.reduce((sum, s) => sum + s.length, 0);
  if (!total) return;
  scrambling.add(el);

  // The ghost starts out showing the real text, so nothing flickers if the
  // first frame is late.
  const ghosts = nodes.map((node, k) => {
    const ghost = document.createElement("x-glyphs");
    ghost.translate = false;
    ghost.setAttribute("aria-hidden", "true");
    ghost.textContent = originals[k];
    if ([...originals[k]].some((ch) => !KEEP.test(ch))) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const { style } = ghost;
      style.display = "inline-block";
      style.width = `${range.getBoundingClientRect().width}px`;
      style.overflow = "clip";
      style.whiteSpace = "nowrap";
      style.flexShrink = "0";
    }
    node.before(ghost);
    node.data = "";
    return ghost;
  });

  let raf = 0;
  let safety = 0;
  function finish() {
    cancelAnimationFrame(raf);
    clearTimeout(safety);
    ghosts.forEach((ghost) => ghost.remove());
    // Non-empty means something else wrote into the node while it was blank
    // (a translator swapping in its own text): theirs wins. Otherwise the
    // original string goes back exactly as it was.
    nodes.forEach((node, k) => {
      if (node.data === "") node.data = originals[k];
    });
    scrambling.delete(el);
  }
  // requestAnimationFrame is paused in background tabs; this timer guarantees
  // the real text always comes back.
  safety = window.setTimeout(finish, duration + 400);

  const start = performance.now();
  let lastPaint = 0;
  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration);
    if (t === 1) return finish();
    if (now - lastPaint > 45) {
      lastPaint = now;
      const revealed = Math.floor(t * total);
      let index = 0;
      ghosts.forEach((ghost, k) => {
        let out = "";
        for (const ch of originals[k]) {
          const keep = index < revealed || KEEP.test(ch);
          out += keep ? ch : glyphs[(Math.random() * glyphs.length) | 0];
          index++;
        }
        ghost.textContent = out;
      });
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
}

export default function MotionFX() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar. Re-measured on route change (page height changes).
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Click ripple — also useful on touch screens, so no pointer-type gate.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    function onDown(e: PointerEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>(RIPPLE);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      el.style.setProperty("--rip-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--rip-y", `${y.toFixed(1)}px`);
      el.style.setProperty("--rip-s", ((far * 2) / 12 + 1).toFixed(2));
      el.dataset.ripple = el.dataset.ripple === "a" ? "b" : "a";
    }
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // Decode effect on "// EYEBROW" labels as they scroll into view.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          scramble(entry.target as HTMLElement);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll(".eyebrow").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Magnet, tilt, cursor ring — mouse/trackpad only.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ring = ringRef.current;
    const springs = new Map<HTMLElement, Spring>();
    const inlineCache = new WeakMap<Element, boolean>();
    let target: Element | null = null;
    let magnetEl: HTMLElement | null = null;
    let tiltEl: HTMLElement | null = null;
    let px = -200;
    let py = -200;
    let rx = -200;
    let ry = -200;
    let ringShown = false;
    let raf: number | null = null;

    // transform/translate have no effect on plain inline boxes (e.g. a link
    // in the middle of a sentence), so those are left alone.
    function isInline(el: Element) {
      let v = inlineCache.get(el);
      if (v === undefined) {
        v = getComputedStyle(el).display === "inline";
        inlineCache.set(el, v);
      }
      return v;
    }

    function spring(el: HTMLElement) {
      let s = springs.get(el);
      if (!s) {
        s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
        springs.set(el, s);
      }
      return s;
    }

    function release(el: HTMLElement | null) {
      if (!el) return;
      const s = springs.get(el);
      if (s) {
        s.tx = 0;
        s.ty = 0;
      }
    }

    function resetTilt(el: HTMLElement | null) {
      if (!el) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    }

    function setFlag(name: string, on: boolean) {
      if (!ring) return;
      if (on && !ring.hasAttribute(name)) ring.setAttribute(name, "");
      else if (!on && ring.hasAttribute(name)) ring.removeAttribute(name);
    }

    function frame() {
      raf = null;
      let busy = false;

      // 1. Which element is under the pointer?
      let nextMagnet = target?.closest<HTMLElement>(MAGNET) ?? null;
      if (nextMagnet && (isInline(nextMagnet) || nextMagnet.closest("[data-no-magnet]"))) {
        nextMagnet = null;
      }
      if (nextMagnet !== magnetEl) {
        release(magnetEl);
        magnetEl = nextMagnet;
      }
      if (magnetEl) {
        const s = spring(magnetEl);
        const r = magnetEl.getBoundingClientRect();
        // The rect already includes our own offset — remove it, or the
        // button would chase itself.
        const left = r.left - s.x;
        const right = r.right - s.x;
        const cx = left + r.width / 2;
        const cy = r.top - s.y + r.height / 2;
        const nx = clamp((px - cx) / (r.width / 2), -1, 1);
        const ny = clamp((py - cy) / (r.height / 2), -1, 1);
        const maxX = clamp(r.width * 0.12, 4, 12);
        const maxY = clamp(r.height * 0.22, 3, 8);
        const vw = document.documentElement.clientWidth;
        s.tx = clamp(nx * maxX, -left, vw - right); // never push past the viewport edge
        s.ty = ny * maxY;
      }

      const nextTilt = target?.closest<HTMLElement>(TILT) ?? null;
      if (nextTilt !== tiltEl) {
        resetTilt(tiltEl);
        tiltEl = nextTilt;
      }
      if (tiltEl) {
        const r = tiltEl.getBoundingClientRect();
        const u = clamp((px - r.left) / r.width, 0, 1);
        const v = clamp((py - r.top) / r.height, 0, 1);
        const max = r.width > 520 ? 3 : 7;
        tiltEl.style.setProperty("--ry", `${((u - 0.5) * 2 * max).toFixed(2)}deg`);
        tiltEl.style.setProperty("--rx", `${((0.5 - v) * 2 * max).toFixed(2)}deg`);
        tiltEl.style.setProperty("--gx", `${(u * 100).toFixed(1)}%`);
        tiltEl.style.setProperty("--gy", `${(v * 100).toFixed(1)}%`);
      }

      // 2. Springs: lean toward the target, overshoot a little, settle.
      for (const [el, s] of springs) {
        s.vx = (s.vx + (s.tx - s.x) * 0.16) * 0.74;
        s.vy = (s.vy + (s.ty - s.y) * 0.16) * 0.74;
        s.x += s.vx;
        s.y += s.vy;
        const settled =
          Math.abs(s.tx - s.x) < 0.05 &&
          Math.abs(s.ty - s.y) < 0.05 &&
          Math.abs(s.vx) < 0.05 &&
          Math.abs(s.vy) < 0.05;
        if (settled && s.tx === 0 && s.ty === 0 && el !== magnetEl) {
          el.style.removeProperty("translate");
          springs.delete(el);
          continue;
        }
        el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        if (!settled) busy = true;
      }

      // 3. Cursor ring follows with a slight lag.
      if (ring) {
        rx += (px - rx) * 0.24;
        ry += (py - ry) * 0.24;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        if (Math.abs(px - rx) > 0.3 || Math.abs(py - ry) > 0.3) busy = true;
        setFlag("data-hover", !!target?.closest(CLICKABLE));
        setFlag("data-text", !!target?.closest(TEXT_INPUT));
      }

      if (busy) schedule();
    }

    function schedule() {
      if (raf === null) raf = requestAnimationFrame(frame);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      target = e.target as Element | null;
      if (ring && !ringShown) {
        rx = px;
        ry = py;
        ring.style.opacity = "1";
        ringShown = true;
      }
      schedule();
    }

    function onOver(e: PointerEvent) {
      const brand = (e.target as Element | null)?.closest<HTMLElement>(".header .brand");
      if (brand && !brand.contains(e.relatedTarget as Node | null)) scramble(brand, 550);
    }

    function onLeaveWindow() {
      target = null;
      if (ring) {
        ring.style.opacity = "0";
        ringShown = false;
      }
      schedule();
    }

    const onDown = () => setFlag("data-down", true);
    const onUp = () => setFlag("data-down", false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      if (raf !== null) cancelAnimationFrame(raf);
      for (const el of springs.keys()) el.style.removeProperty("translate");
      resetTilt(tiltEl);
    };
  }, []);

  return (
    <>
      <div ref={progressRef} className="scroll-progress no-print" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring no-print" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
