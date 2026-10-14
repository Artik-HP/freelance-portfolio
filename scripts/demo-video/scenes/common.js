// Helpers shared by the demo scenes. A scene is a pure function of time: it
// builds its DOM once in mount(), and render(t) then sets everything that
// depends on the moment t (seconds from the start of the video) — text that is
// being typed, which bubble is visible, where the pointer is. Nothing runs by
// itself, so the same t always gives the same frame and the video can be
// rendered one frame at a time, as slowly as it takes.

export const clamp01 = (x) => Math.max(0, Math.min(1, x));
/** Progress of t through the interval [a, b], 0…1. */
export const seg = (t, a, b) => clamp01((t - a) / (b - a));
export const easeOut = (x) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** The part of `text` typed by time t when typing starts at t0 at `cps` characters a second. */
export function typed(text, t, t0, cps) {
  return text.slice(0, Math.floor(Math.max(0, t - t0) * cps));
}

/** Tiny element factory: h("div", { class: "x", style: "…" }, child, "text", …). */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.className = v;
    else if (k === "html") el.innerHTML = v;
    else el.setAttribute(k, v);
  }
  for (const c of children) if (c != null) el.append(c);
  return el;
}

/** Shows or hides an element without leaving a gap (display, not opacity). */
export function show(el, on, display = "") {
  el.style.display = on ? display : "none";
}

/** Fade + small rise for a bubble that appears at time `at` (call every frame). */
export function appear(el, t, at, rise = 8, dur = 0.28) {
  const p = easeOut(seg(t, at, at + dur));
  el.style.display = t >= at ? "" : "none";
  el.style.opacity = String(p);
  el.style.transform = `translateY(${(1 - p) * rise}px)`;
}

// ---- the three pieces of frame chrome -------------------------------------
// steps: [{ from, to, text }] — the caption bar shows the one t falls into.
export function mountChrome(frame, { steps, badge = "Сценарий на тестовых данных" }) {
  const brand = h("div", { class: "v-brand", html: "<b>Artem</b><i>/</i>ПОРТФОЛИО · ДЕМОНСТРАЦИЯ" });
  const chip = h("div", { class: "v-badge" }, badge);
  const stepNo = h("div", { class: "v-step" });
  const text = h("div", { class: "v-caption-text" });
  const dots = h("div", { class: "v-dots" }, ...steps.map(() => h("i")));
  const caption = h("div", { class: "v-caption" }, stepNo, text, dots);
  const stage = h("div", { class: "v-stage" });
  frame.append(stage, brand, chip, caption);

  return {
    stage,
    update(t) {
      let i = steps.findIndex((s) => t >= s.from && t < s.to);
      if (i < 0) i = t < steps[0].from ? 0 : steps.length - 1;
      const s = steps[i];
      const p = easeOut(seg(t, s.from, s.from + 0.3));
      stepNo.textContent = `${i + 1}/${steps.length}`;
      text.textContent = s.text;
      text.style.opacity = String(i === 0 ? 1 : p);
      text.style.transform = `translateY(${(1 - p) * 6}px)`;
      [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    },
  };
}

// ---- the mouse pointer --------------------------------------------------------
const ARROW =
  '<svg viewBox="0 0 26 26" width="26" height="26"><path d="M4 2.5v18.6l4.9-4.5 3.2 7.3 3.1-1.4-3.2-7.2 6.9-.4L4 2.5Z" fill="#fff" stroke="#0a0b0e" stroke-width="1.6" stroke-linejoin="round"/></svg>';

// way: [{ t, x, y } | { t, get: () => ({ x, y }) }] — the pointer eases from one
// point to the next and rests before the first / after the last. A point with
// get() is looked up at render time, so it can aim at an element whose position
// depends on the moment (a chat bubble pushed up by newer messages).
// clicks: [t, …] — a ripple and a small press at the pointer's position then.
export function mountCursor(frame, way, clicks = []) {
  const cursor = h("div", { class: "v-cursor", html: ARROW });
  const ripple = h("div", { class: "v-ripple" });
  frame.append(ripple, cursor);

  const point = (w) => (w.get ? w.get() : w);
  function at(t) {
    if (t <= way[0].t) return point(way[0]);
    for (let i = 1; i < way.length; i++) {
      if (t <= way[i].t) {
        const a = point(way[i - 1]);
        const b = point(way[i]);
        const p = easeInOut(seg(t, a.t, b.t));
        return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
      }
    }
    return point(way[way.length - 1]);
  }

  return {
    update(t) {
      const { x, y } = at(t);
      const click = clicks.find((c) => t >= c - 0.1 && t <= c + 0.5);
      const press = click !== undefined && t >= click - 0.08 && t <= click + 0.1;
      // (x, y) is where the arrow's tip points; the SVG's tip sits at (4, 2.5)
      // inside its 26px box, so the box is shifted back by that much.
      cursor.style.transform = `translate(${x - 4}px, ${y - 2.5}px) scale(${press ? 0.86 : 1})`;
      cursor.style.transformOrigin = "4px 2.5px";
      cursor.style.opacity = t < way[0].t - 0.2 ? "0" : "1";
      if (click !== undefined && t >= click) {
        const p = seg(t, click, click + 0.5);
        const r = 10 + p * 34;
        ripple.style.cssText = `left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;opacity:${1 - p}`;
      } else {
        ripple.style.opacity = "0";
      }
    },
  };
}

// Convert a rect measured with getBoundingClientRect() into the stage-relative
// point a pointer should aim at (the centre of the element).
export function centerOf(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
