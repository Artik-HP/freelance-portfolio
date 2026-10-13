// Page background artwork. Every image in public/backgrounds is drawn by this
// file — no stock photos, no AI-generated images. It runs in a browser page
// (see generate.mjs) and exposes window.renderArt(id, width, height).
// Randomness is seeded from the page id, so the same input gives the same image.
(() => {
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${clamp(a)})`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ramp = (cols, t) => {
    const x = clamp(t) * (cols.length - 1);
    const i = Math.min(Math.floor(x), cols.length - 2);
    return mix(cols[i], cols[i + 1], x - i);
  };
  const WHITE = [255, 255, 255];
  const P = {
    blue: hex("#5b8cff"),
    violet: hex("#a78bfa"),
    cyan: hex("#35e0c4"),
    sky: hex("#38bdf8"),
    ice: hex("#a5f3fc"),
    pink: hex("#f472b6"),
    rose: hex("#fb7185"),
    fuchsia: hex("#e879f9"),
    indigo: hex("#818cf8"),
    gold: hex("#fbbf24"),
    amber: hex("#f59e0b"),
    orange: hex("#fb923c"),
    peach: hex("#fdba74"),
    lime: hex("#a3e635"),
    emerald: hex("#34d399"),
    teal: hex("#2dd4bf"),
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(s) {
    let h = 2166136261;
    for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return h >>> 0;
  }

  // 2D gradient noise, roughly in [-0.7, 0.7].
  function makeNoise(rand) {
    const perm = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    const p = new Uint8Array(512).map((_, i) => perm[i & 255]);
    const G = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [0.7071, 0.7071], [-0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, -0.7071],
    ];
    const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    return (x, y) => {
      const X = Math.floor(x);
      const Y = Math.floor(y);
      const xf = x - X;
      const yf = y - Y;
      const xi = X & 255;
      const yi = Y & 255;
      const g = (i, j, dx, dy) => {
        const v = G[p[p[xi + i] + yi + j] & 7];
        return v[0] * dx + v[1] * dy;
      };
      const u = fade(xf);
      const v = fade(yf);
      const a = g(0, 0, xf, yf) + u * (g(1, 0, xf - 1, yf) - g(0, 0, xf, yf));
      const b = g(0, 1, xf, yf - 1) + u * (g(1, 1, xf - 1, yf - 1) - g(0, 1, xf, yf - 1));
      return a + v * (b - a);
    };
  }

  function makeKit(ctx, w, h, seed) {
    const rand = mulberry32(seed);
    const noise = makeNoise(rand);
    const portrait = h > w;
    const S = Math.min(w, h) / 1200;
    const k = {
      rand,
      noise,
      portrait,
      S,
      area: (w * h) / (1920 * 1200),
      range: (a, b) => a + (b - a) * rand(),
      pick: (arr) => arr[Math.floor(rand() * arr.length)],
      gauss: () => {
        const u = 1 - rand();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * rand());
      },
      fbm: (x, y, octaves = 4) => {
        let sum = 0;
        let amp = 0.5;
        let f = 1;
        for (let i = 0; i < octaves; i++) {
          sum += amp * noise(x * f, y * f);
          f *= 2;
          amp *= 0.5;
        }
        return sum;
      },
      // Wide screens: quieter behind the centred text column.
      calm: (x) => (portrait ? 0.8 : 0.5 + 0.5 * smooth(0.12, 0.42, Math.abs(x / w - 0.5))),
      fill(top, bottom) {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, top);
        g.addColorStop(1, bottom);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      },
      blob(x, y, r, c, a) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(c, a));
        g.addColorStop(0.45, rgba(c, a * 0.4));
        g.addColorStop(1, rgba(c, 0));
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      },
      disc(x, y, r, c, a) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, rgba(c, a));
        g.addColorStop(0.75, rgba(c, a * 0.8));
        g.addColorStop(1, rgba(c, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      },
      dot(x, y, r, c, a) {
        ctx.fillStyle = rgba(c, a);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      },
      // Strokes the same path several times: wide and blurred, then sharp.
      glow(draw, style, layers) {
        for (const l of layers) {
          ctx.save();
          if (l.blur) ctx.filter = `blur(${l.blur}px)`;
          ctx.globalAlpha = clamp(l.alpha);
          ctx.lineWidth = l.width;
          ctx.strokeStyle = style;
          ctx.beginPath();
          draw();
          ctx.stroke();
          ctx.restore();
        }
      },
      across(c, a) {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        const mid = portrait ? 0.8 : 0.4;
        g.addColorStop(0, rgba(c, a));
        g.addColorStop(0.3, rgba(c, a * (portrait ? 0.8 : 0.6)));
        g.addColorStop(0.5, rgba(c, a * mid));
        g.addColorStop(0.7, rgba(c, a * (portrait ? 0.8 : 0.6)));
        g.addColorStop(1, rgba(c, a));
        return g;
      },
      spline(pts, seg = 24) {
        const out = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[Math.max(0, i - 1)];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = pts[Math.min(pts.length - 1, i + 2)];
          for (let s = 0; s < seg; s++) {
            const t = s / seg;
            const t2 = t * t;
            const t3 = t2 * t;
            out.push(
              [0, 1].map(
                (d) =>
                  0.5 *
                  (2 * p1[d] +
                    (-p0[d] + p2[d]) * t +
                    (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 +
                    (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3),
              ),
            );
          }
        }
        out.push(pts[pts.length - 1]);
        return out;
      },
      line(pts) {
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      },
      // Marching squares over a scalar field: topographic lines.
      contours(field, levels, cell, styleFor) {
        const cols = Math.ceil(w / cell) + 1;
        const rows = Math.ceil(h / cell) + 1;
        const v = new Float32Array(cols * rows);
        let min = Infinity;
        let max = -Infinity;
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const f = field(i * cell, j * cell);
            v[j * cols + i] = f;
            min = Math.min(min, f);
            max = Math.max(max, f);
          }
        }
        for (let l = 1; l <= levels; l++) {
          const t = min + ((max - min) * l) / (levels + 1);
          ctx.strokeStyle = styleFor(l);
          ctx.beginPath();
          for (let j = 0; j < rows - 1; j++) {
            for (let i = 0; i < cols - 1; i++) {
              const a = v[j * cols + i];
              const b = v[j * cols + i + 1];
              const c = v[(j + 1) * cols + i + 1];
              const d = v[(j + 1) * cols + i];
              const x = i * cell;
              const y = j * cell;
              const pts = [];
              const edge = (p, q, x1, y1, x2, y2) => {
                if (p < t !== q < t) {
                  const s = (t - p) / (q - p);
                  pts.push([x1 + (x2 - x1) * s, y1 + (y2 - y1) * s]);
                }
              };
              edge(a, b, x, y, x + cell, y);
              edge(b, c, x + cell, y, x + cell, y + cell);
              edge(c, d, x + cell, y + cell, x, y + cell);
              edge(d, a, x, y + cell, x, y);
              for (let n = 0; n + 1 < pts.length; n += 2) {
                ctx.moveTo(pts[n][0], pts[n][1]);
                ctx.lineTo(pts[n + 1][0], pts[n + 1][1]);
              }
            }
          }
          ctx.stroke();
        }
      },
      // Adds a blurred copy of the bright parts: the "light" look.
      bloom(radius, alpha) {
        const tmp = document.createElement("canvas");
        tmp.width = w;
        tmp.height = h;
        const t = tmp.getContext("2d");
        t.filter = "contrast(2)";
        t.drawImage(ctx.canvas, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = alpha;
        ctx.filter = `blur(${radius}px)`;
        ctx.drawImage(tmp, 0, 0);
        ctx.restore();
      },
      vignette(strength) {
        const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.6);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, `rgba(0,0,0,${strength})`);
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      },
    };
    return k;
  }

  // Home: an LED panel lit by waves of light (echoes the hero photo).
  function home(ctx, w, h, k) {
    const { rand, noise, S } = k;
    k.fill("#05060b", "#070a14");
    k.blob(w * 0.78, h * 0.28, w * 0.6, P.blue, 0.22);
    k.blob(w * 0.12, h * 0.78, w * 0.55, P.violet, 0.16);
    k.blob(w * 0.92, h * 0.86, w * 0.4, P.cyan, 0.1);
    ctx.globalCompositeOperation = "lighter";
    for (const [yc, amp, c] of [
      [0.3, 0.07, P.violet],
      [0.5, 0.1, P.blue],
      [0.72, 0.08, P.cyan],
    ]) {
      const ph = rand() * TAU;
      const fr = k.range(0.5, 0.9);
      k.glow(
        () => {
          for (let x = -40; x <= w + 40; x += 10) {
            const y = h * (yc + amp * Math.sin((x / w) * TAU * fr + ph) + 0.04 * noise(x * 0.0015, yc * 9));
            if (x === -40) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        },
        k.across(c, 1),
        [
          { blur: 50 * S, width: 120 * S, alpha: 0.12 },
          { blur: 14 * S, width: 18 * S, alpha: 0.22 },
          { blur: 0, width: 1.6 * S, alpha: 0.75 },
        ],
      );
    }
    const d = 12 * S;
    const band = (x, yc, amp, ph) => h * (yc + amp * Math.sin((x / w) * TAU * 0.8 + ph) + 0.05 * noise(x * 0.002, ph));
    const cols = [P.violet, P.blue, P.sky, P.cyan];
    for (let y = d / 2; y < h; y += d) {
      for (let x = d / 2; x < w; x += d) {
        const b1 = band(x, k.portrait ? 0.62 : 0.66, 0.08, 0.7);
        const b2 = band(x, k.portrait ? 0.4 : 0.42, 0.06, 2.6);
        let I = Math.exp(-(((y - b1) / (h * 0.09)) ** 2)) + 0.6 * Math.exp(-(((y - b2) / (h * 0.045)) ** 2));
        I *= 0.55 + 0.9 * Math.max(0, noise(x * 0.005, y * 0.005) + 0.2);
        I = I * k.calm(x) + 0.04;
        if (rand() < 0.003) I += 0.7;
        const r = d * 0.38 * Math.min(1, I) ** 0.55;
        if (r < 0.4 * S) continue;
        const c = mix(ramp(cols, x / w + 0.15 * noise(y * 0.002, 3)), WHITE, clamp(I - 0.8) * 1.5);
        k.dot(x, y, r, c, 0.2 + I * 0.8);
      }
    }
    for (let i = 0; i < 40; i++) {
      const x = rand() * w;
      const y = rand() * h;
      k.disc(x, y, (4 + rand() ** 2 * 30) * S, k.pick([P.blue, P.violet, P.cyan, P.sky]), (0.05 + rand() * 0.14) * k.calm(x));
    }
    k.bloom(10 * S, 0.6);
    k.vignette(0.6);
  }

  // About: silk-like threads following a flow field.
  function about(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#07060b", "#0b0711");
    k.blob(w * 0.18, h * 0.25, w * 0.55, P.violet, 0.16);
    k.blob(w * 0.88, h * 0.72, w * 0.5, P.rose, 0.12);
    k.blob(w * 0.6, h * 0.1, w * 0.35, P.gold, 0.05);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    const f = 0.0011 / S;
    const cols = [P.indigo, P.violet, P.rose, P.gold];
    const trace = (x, y, steps, step) => {
      ctx.moveTo(x, y);
      for (let s = 0; s < steps; s++) {
        const a = k.fbm(x * f, y * f, 3) * TAU * 1.6;
        x += Math.cos(a) * step;
        y += Math.sin(a) * step;
        ctx.lineTo(x, y);
      }
    };
    const n = Math.round(2600 * k.area);
    for (let i = 0; i < n; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const c = ramp(cols, (k.noise(x * 0.0006 + 7, y * 0.0006) + 0.6) / 1.2);
      ctx.strokeStyle = rgba(c, 0.09 * k.calm(x));
      ctx.lineWidth = S;
      ctx.beginPath();
      trace(x, y, 120, 3 * S);
      ctx.stroke();
    }
    for (let i = 0; i < 44; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const c = k.pick([P.gold, P.rose, P.violet]);
      k.glow(() => trace(x, y, 160, 3 * S), rgba(c, 1), [
        { blur: 8 * S, width: 6 * S, alpha: 0.18 * k.calm(x) },
        { blur: 0, width: 1.2 * S, alpha: 0.6 * k.calm(x) },
      ]);
    }
    k.bloom(8 * S, 0.5);
    k.vignette(0.6);
  }

  // Services: an isometric night city — districts of towers at the sides,
  // an open lit square in the middle.
  function services(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#05060a", "#0a0b12");
    k.blob(w * 0.85, h * 0.15, w * 0.5, P.orange, 0.14);
    k.blob(w * 0.1, h * 0.9, w * 0.5, P.blue, 0.14);
    const a = 30 * S;
    const dx = a * 0.866;
    const dy = a * 0.5;
    const run = (h * dx) / dy;
    ctx.strokeStyle = rgba([80, 96, 140], 0.14);
    ctx.lineWidth = S;
    ctx.beginPath();
    for (let c = w / 2 - Math.ceil((w + run) / (2 * dx)) * 2 * dx; c < w + run; c += 2 * dx) {
      ctx.moveTo(c, 0);
      ctx.lineTo(c + run, h);
      ctx.moveTo(c, 0);
      ctx.lineTo(c - run, h);
    }
    ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 14; i++) {
      const x = rand() * w;
      k.blob(x, rand() * h, (60 + rand() * 90) * S, k.pick([P.amber, P.sky]), 0.08 * k.calm(x));
    }
    ctx.globalCompositeOperation = "source-over";
    const poly = (pts, fill) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      k.line(pts);
      ctx.closePath();
      ctx.fill();
    };
    const windows = (x0, y0, sx, sy, hp, chance, col) => {
      for (let r = 8 * S; r < hp - 6 * S; r += 8 * S) {
        for (const t of [0.22, 0.5, 0.78]) {
          if (rand() < chance) k.dot(x0 + t * sx, y0 + t * sy + r, 1.3 * S, col, 0.5 + rand() * 0.45);
        }
      }
    };
    const block = (x, y, hp, roof) => {
      const top = [[x, y - hp], [x + dx, y + dy - hp], [x, y + 2 * dy - hp], [x - dx, y + dy - hp]];
      poly([[x - dx, y + dy - hp], [x, y + 2 * dy - hp], [x, y + 2 * dy], [x - dx, y + dy]], "#121622");
      poly([[x, y + 2 * dy - hp], [x + dx, y + dy - hp], [x + dx, y + dy], [x, y + 2 * dy]], "#0b0d14");
      poly(top, roof ? rgba(mix([26, 30, 44], roof, 0.25), 1) : "#1b2030");
      windows(x - dx, y + dy - hp, dx, dy, hp, 0.3, P.amber);
      windows(x, y + 2 * dy - hp, dx, -dy, hp, 0.2, P.peach);
      ctx.lineJoin = "round";
      if (roof) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        k.glow(() => k.line([...top, top[0]]), rgba(roof, 1), [
          { blur: 10 * S, width: 8 * S, alpha: 0.4 },
          { blur: 0, width: 1.5 * S, alpha: 0.95 },
        ]);
        ctx.restore();
      } else {
        ctx.strokeStyle = rgba([90, 104, 140], 0.4);
        ctx.lineWidth = S;
        ctx.beginPath();
        k.line([...top, top[0]]);
        ctx.stroke();
      }
    };
    const umax = Math.ceil(w / 2 / dx) + 2;
    const vmax = Math.ceil(h / dy) + 30;
    for (let v = -4; v < vmax; v++) {
      for (let u = -umax; u <= umax; u++) {
        if ((u + v) % 2 !== 0) continue;
        const x = w / 2 + u * dx;
        const y = v * dy;
        const edge = k.portrait
          ? smooth(0.18, 0.46, Math.abs(y / h - 0.52))
          : smooth(0.12, 0.44, Math.abs(x / w - 0.5));
        const d = k.fbm(x * 0.004, y * 0.004, 3) + 0.4 * edge - 0.12;
        if (d <= 0) continue;
        const hp = a * Math.min(7.5, (0.8 + d * 16 * (0.25 + 0.75 * edge)) * (0.7 + 0.6 * rand()));
        if (y - hp > h + a) continue;
        const roof = hp > 5 * a && rand() < 0.45 ? (rand() < 0.7 ? P.orange : P.sky) : null;
        block(x, y, hp, roof);
      }
    }
    k.bloom(8 * S, 0.55);
    k.vignette(0.6);
  }

  // Process: a route across a topographic map, three milestones on it.
  function process(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#04080a", "#061015");
    k.blob(w * 0.15, h * 0.7, w * 0.5, P.teal, 0.14);
    k.blob(w * 0.85, h * 0.3, w * 0.5, P.sky, 0.14);
    ctx.lineWidth = S;
    k.contours(
      (x, y) => k.fbm((x * 0.0016) / S, (y * 0.0016) / S, 3),
      16,
      9 * S,
      (l) => rgba(P.teal, l % 4 === 0 ? 0.16 : 0.07),
    );
    const pts = (
      k.portrait
        ? [[-0.1, 0.92], [0.24, 0.8], [0.72, 0.72], [0.8, 0.5], [0.34, 0.36], [0.22, 0.18], [0.62, -0.06]]
        : [[-0.06, 0.84], [0.13, 0.64], [0.3, 0.84], [0.52, 0.9], [0.72, 0.7], [0.87, 0.36], [1.06, 0.12]]
    ).map(([x, y]) => [x * w, y * h]);
    const curve = k.spline(pts, 30);
    const grad = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[6][0], pts[6][1]);
    grad.addColorStop(0, rgba(P.teal, 1));
    grad.addColorStop(0.55, rgba(P.sky, 1));
    grad.addColorStop(1, rgba(P.ice, 1));
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    k.glow(() => k.line(curve), grad, [
      { blur: 36 * S, width: 70 * S, alpha: 0.14 },
      { blur: 8 * S, width: 12 * S, alpha: 0.3 },
      { blur: 0, width: 2.4 * S, alpha: 0.9 },
    ]);
    for (let i = 0; i < 700; i++) {
      const p = curve[Math.floor(rand() * curve.length)];
      k.dot(
        p[0] + k.gauss() * 26 * S,
        p[1] + k.gauss() * 26 * S,
        (0.5 + rand() ** 3 * 2.2) * S,
        k.pick([P.teal, P.sky, P.ice, WHITE]),
        0.25 + rand() * 0.6,
      );
    }
    [1, 3, 5].forEach((idx, n) => {
      const [x, y] = pts[idx];
      k.blob(x, y, 150 * S, n === 2 ? P.ice : P.teal, 0.28);
      for (const [r, al] of [[16, 0.9], [30, 0.45], [48, 0.2]]) {
        ctx.strokeStyle = rgba(WHITE, al);
        ctx.lineWidth = 1.6 * S;
        ctx.beginPath();
        ctx.arc(x, y, r * S, 0, TAU);
        ctx.stroke();
      }
      k.dot(x, y, 7 * S, WHITE, 1);
    });
    k.bloom(10 * S, 0.55);
    k.vignette(0.55);
  }

  // Contact: two signals whose ripples interfere.
  function contact(ctx, w, h, k) {
    const { S } = k;
    const src = (k.portrait ? [[0.18, 0.16], [0.84, 0.86]] : [[0.1, 0.24], [0.9, 0.8]]).map(([x, y]) => [x * w, y * h]);
    const lam = 44 * S;
    const img = ctx.createImageData(w, h);
    const data = img.data;
    const bg = hex("#0a0610");
    const cols = [P.violet, P.pink, P.peach];
    const reach = Math.hypot(w, h) * 0.5;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const d1 = Math.hypot(x - src[0][0], y - src[0][1]);
        const d2 = Math.hypot(x - src[1][0], y - src[1][1]);
        const c1 = Math.cos((d1 / lam) * TAU);
        const c2 = Math.cos((d2 / lam) * TAU);
        const ridge = Math.max(0, (c1 + c2) / 2) ** 8 * Math.exp(-Math.min(d1, d2) / (reach * 0.42));
        const rings =
          Math.max(0, c1) ** 24 * Math.exp(-d1 / (reach * 0.36)) + Math.max(0, c2) ** 24 * Math.exp(-d2 / (reach * 0.36));
        const I = (ridge * 0.6 + rings) * k.calm(x);
        const c = ramp(cols, d1 / (d1 + d2));
        const i = (y * w + x) * 4;
        data[i] = bg[0] + c[0] * I;
        data[i + 1] = bg[1] + c[1] * I;
        data[i + 2] = bg[2] + c[2] * I;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    ctx.globalCompositeOperation = "lighter";
    src.forEach(([x, y], n) => {
      const c = n ? P.peach : P.violet;
      k.blob(x, y, 260 * S, c, 0.3);
      k.dot(x, y, 6 * S, WHITE, 0.95);
      for (const r of [18, 34]) {
        ctx.strokeStyle = rgba(c, 0.6);
        ctx.lineWidth = 1.5 * S;
        ctx.beginPath();
        ctx.arc(x, y, r * S, 0, TAU);
        ctx.stroke();
      }
    });
    k.bloom(8 * S, 0.55);
    k.vignette(0.55);
  }

  // Skills: a constellation — skills as stars, links between them.
  function skills(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#03050b", "#050914");
    k.blob(w * 0.2, h * 0.3, w * 0.5, P.blue, 0.14);
    k.blob(w * 0.82, h * 0.7, w * 0.5, P.cyan, 0.1);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 1800 * k.area; i++) {
      k.dot(rand() * w, rand() * h, (0.3 + rand() ** 4 * 1.4) * S, mix(P.ice, WHITE, rand()), 0.1 + rand() * 0.55);
    }
    const nodes = [];
    const want = 140 * k.area;
    for (let tries = 0; tries < 8000 && nodes.length < want; tries++) {
      const x = rand() * w;
      const y = rand() * h;
      if (rand() > k.calm(x) * 1.1) continue;
      if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 78 * S)) continue;
      nodes.push({ x, y, deg: 0, c: k.pick([P.cyan, P.blue, P.sky, P.ice]) });
    }
    const edges = [];
    for (const n of nodes) {
      const near = nodes
        .filter((m) => m !== n)
        .map((m) => [m, Math.hypot(m.x - n.x, m.y - n.y)])
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3);
      for (const [m, d] of near) {
        if (d < 230 * S && !edges.some((e) => e[0] === m && e[1] === n)) {
          edges.push([n, m, d]);
          n.deg++;
          m.deg++;
        }
      }
    }
    for (const [a, b, d] of edges) {
      const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      const al = 0.45 * (1 - d / (240 * S));
      g.addColorStop(0, rgba(a.c, al));
      g.addColorStop(1, rgba(b.c, al));
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.1 * S;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (const n of nodes) {
      const r = (1.6 + n.deg * 0.7) * S;
      const hub = n.deg >= 5;
      k.blob(n.x, n.y, r * (hub ? 14 : 7), n.c, hub ? 0.3 : 0.16);
      k.dot(n.x, n.y, r, mix(n.c, WHITE, 0.6), 0.95);
      if (hub) {
        ctx.strokeStyle = rgba(n.c, 0.5);
        ctx.lineWidth = S;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 4, 0, TAU);
        ctx.stroke();
      }
    }
    k.bloom(8 * S, 0.5);
    k.vignette(0.6);
  }

  // Automation: a circuit board with live traces and chips.
  function automation(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#030806", "#050b08");
    k.blob(w * 0.85, h * 0.2, w * 0.5, P.lime, 0.08);
    k.blob(w * 0.1, h * 0.85, w * 0.5, P.emerald, 0.12);
    const g = 16 * S;
    const cols = Math.ceil(w / g) + 1;
    const rows = Math.ceil(h / g) + 1;
    const used = new Uint8Array(cols * rows);
    const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    const traces = [];
    const count = Math.round(260 * k.area);
    for (let t = 0; t < count * 6 && traces.length < count; t++) {
      let i = Math.floor(rand() * cols);
      let j = Math.floor(rand() * rows);
      if (used[j * cols + i] || rand() > k.calm(i * g)) continue;
      let dir = Math.floor(rand() * 4) * 2;
      const path = [[i, j]];
      used[j * cols + i] = 1;
      const len = 6 + Math.floor(rand() * 34);
      let since = 0;
      for (let s = 0; s < len; s++) {
        since++;
        if ((dir % 2 === 1 && since > 1 + rand() * 3) || (dir % 2 === 0 && since > 4 && rand() < 0.12)) {
          dir = (dir + (rand() < 0.5 ? 1 : 7)) % 8;
          since = 0;
        }
        const ni = i + dirs[dir][0];
        const nj = j + dirs[dir][1];
        if (ni < 0 || nj < 0 || ni >= cols || nj >= rows || used[nj * cols + ni]) break;
        i = ni;
        j = nj;
        used[j * cols + i] = 1;
        path.push([i, j]);
      }
      if (path.length > 3) traces.push(path.map(([pi, pj]) => [pi * g, pj * g]));
    }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const p of traces) {
      ctx.strokeStyle = rgba(P.emerald, 0.2 * k.calm(p[0][0]) + 0.05);
      ctx.lineWidth = 2 * S;
      ctx.beginPath();
      k.line(p);
      ctx.stroke();
      for (const [x, y] of [p[0], p[p.length - 1]]) {
        ctx.fillStyle = "#050b08";
        ctx.strokeStyle = rgba(P.emerald, 0.45);
        ctx.lineWidth = 1.4 * S;
        ctx.beginPath();
        ctx.arc(x, y, 3.4 * S, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "lighter";
    for (const p of traces) {
      if (rand() > 0.28) continue;
      const c = k.pick([P.lime, P.emerald, P.cyan]);
      const al = k.calm(p[0][0]);
      k.glow(() => k.line(p), rgba(c, 1), [
        { blur: 10 * S, width: 8 * S, alpha: 0.25 * al },
        { blur: 0, width: 2 * S, alpha: 0.85 * al },
      ]);
      const s = Math.floor(rand() * (p.length - 3));
      k.glow(() => k.line(p.slice(s, s + 3)), rgba(WHITE, 1), [
        { blur: 6 * S, width: 7 * S, alpha: 0.6 * al },
        { blur: 0, width: 3 * S, alpha: al },
      ]);
    }
    ctx.globalCompositeOperation = "source-over";
    const chip = (x, y) => {
      const cw = 120 * S;
      const ch = 76 * S;
      ctx.strokeStyle = rgba(P.emerald, 0.55);
      ctx.lineWidth = 3 * S;
      ctx.beginPath();
      for (let px = x - cw / 2 + 12 * S; px <= x + cw / 2 - 12 * S; px += 12 * S) {
        ctx.moveTo(px, y - ch / 2 - 9 * S);
        ctx.lineTo(px, y + ch / 2 + 9 * S);
      }
      ctx.stroke();
      ctx.fillStyle = "#08110d";
      ctx.strokeStyle = rgba(P.emerald, 0.6);
      ctx.lineWidth = 1.4 * S;
      ctx.beginPath();
      ctx.roundRect(x - cw / 2, y - ch / 2, cw, ch, 6 * S);
      ctx.fill();
      ctx.stroke();
      k.blob(x, y, 40 * S, P.lime, 0.12);
      k.dot(x - cw / 2 + 12 * S, y - ch / 2 + 12 * S, 3 * S, P.lime, 0.7);
    };
    const chips = k.portrait
      ? [[0.18, 0.1], [0.76, 0.9], [0.84, 0.36]]
      : [[0.06, 0.16], [0.9, 0.22], [0.1, 0.8], [0.86, 0.84]];
    for (const [cx, cy] of chips) chip(cx * w, cy * h);
    k.bloom(6 * S, 0.5);
    k.vignette(0.6);
  }

  // Stack: glowing layers stacked one on another.
  function stack(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#06050c", "#0b0716");
    k.blob(w * 0.8, h * 0.2, w * 0.5, P.indigo, 0.14);
    k.blob(w * 0.2, h * 0.85, w * 0.5, P.pink, 0.1);
    const L = 12;
    const cols = [P.blue, P.indigo, P.violet, P.fuchsia, P.pink];
    const curve = (li) => {
      const pts = [];
      for (let x = -20; x <= w + 20; x += 12) {
        const y =
          h * (0.04 + li * (0.92 / L)) +
          h * 0.1 * k.fbm((x * 0.0011) / S + li * 1.7, li * 0.9, 3) +
          h * 0.035 * Math.sin((x / w) * TAU * 0.55 + li * 0.6);
        pts.push([x, y]);
      }
      return pts;
    };
    const curves = Array.from({ length: L + 1 }, (_, i) => curve(i));
    ctx.globalCompositeOperation = "lighter";
    for (let li = 0; li < L; li++) {
      const top = curves[li];
      const bot = curves[li + 1];
      const c = ramp(cols, li / (L - 1));
      const yTop = Math.min(...top.map((p) => p[1]));
      const yBot = Math.max(...bot.map((p) => p[1]));
      const g = ctx.createLinearGradient(0, yTop, 0, yBot);
      g.addColorStop(0, rgba(c, 0.17));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      k.line(top);
      [...bot].reverse().forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.closePath();
      ctx.fill();
      k.glow(() => k.line(top), k.across(c, 1), [
        { blur: 18 * S, width: 18 * S, alpha: 0.22 },
        { blur: 0, width: 1.8 * S, alpha: 0.9 },
      ]);
      for (let b = 0; b < 5; b++) {
        const [x, y] = top[Math.floor(rand() * top.length)];
        const al = k.calm(x);
        k.blob(x, y, 46 * S, c, 0.3 * al);
        k.dot(x, y, 2.6 * S, WHITE, 0.9 * al);
      }
    }
    for (let i = 0; i < 260 * k.area; i++) {
      const x = rand() * w;
      k.dot(x, rand() * h, (0.6 + rand() ** 3 * 2) * S, k.pick(cols), (0.2 + rand() * 0.5) * k.calm(x));
    }
    k.bloom(8 * S, 0.5);
    k.vignette(0.55);
  }

  // Tools: a blueprint with gears, a protractor and dimension lines.
  function tools(ctx, w, h, k) {
    const { S } = k;
    k.fill("#061022", "#040b18");
    k.blob(w * 0.5, h * 0.5, Math.max(w, h) * 0.7, P.blue, 0.1);
    const ink = hex("#8fb8ff");
    ctx.lineWidth = 1;
    for (const [step, al] of [[20 * S, 0.05], [100 * S, 0.1]]) {
      ctx.strokeStyle = rgba(ink, al);
      ctx.beginPath();
      for (let x = 0; x <= w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y <= h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "lighter";
    const ink2 = rgba(ink, 1);
    const glowLayers = [
      { blur: 6 * S, width: 4 * S, alpha: 0.2 },
      { blur: 0, width: 1.4 * S, alpha: 0.75 },
    ];
    const circle = (x, y, r) => {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, TAU);
    };
    const gear = (x, y, r, teeth, rot) => {
      k.glow(
        () => {
          const inner = r * 0.86;
          const tw = TAU / teeth;
          for (let i = 0; i < teeth; i++) {
            const a0 = rot + i * tw;
            for (const [da, rr] of [[0, inner], [0.12, r], [0.38, r], [0.5, inner], [1, inner]]) {
              const aa = a0 + da * tw;
              const px = x + Math.cos(aa) * rr;
              const py = y + Math.sin(aa) * rr;
              if (i === 0 && da === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
          }
          ctx.closePath();
          circle(x, y, r * 0.22);
          circle(x, y, r * 0.08);
          for (let i = 0; i < 5; i++) {
            const aa = rot + (i * TAU) / 5;
            circle(x + Math.cos(aa) * r * 0.5, y + Math.sin(aa) * r * 0.5, r * 0.12);
          }
        },
        ink2,
        glowLayers,
      );
      ctx.save();
      ctx.setLineDash([10 * S, 6 * S]);
      ctx.strokeStyle = rgba(ink, 0.3);
      ctx.lineWidth = S;
      ctx.beginPath();
      ctx.moveTo(x - r * 1.3, y);
      ctx.lineTo(x + r * 1.3, y);
      ctx.moveTo(x, y - r * 1.3);
      ctx.lineTo(x, y + r * 1.3);
      circle(x, y, r * 0.68);
      ctx.stroke();
      ctx.restore();
    };
    const R = 190 * S;
    const [gx, gy] = k.portrait ? [w * 0.66, h * 0.8] : [w * 0.84, h * 0.3];
    gear(gx, gy, R, 24, 0.1);
    const r2 = 112 * S;
    const ang = k.portrait ? -2.5 : 2.3;
    const g2x = gx + Math.cos(ang) * (R + r2) * 0.93;
    const g2y = gy + Math.sin(ang) * (R + r2) * 0.93;
    gear(g2x, g2y, r2, 14, 0.3);
    const r3 = 64 * S;
    const ang3 = k.portrait ? -0.9 : 1.2;
    gear(g2x + Math.cos(ang3) * (r2 + r3) * 0.92, g2y + Math.sin(ang3) * (r2 + r3) * 0.92, r3, 9, 0.5);
    ctx.save();
    ctx.setLineDash([4 * S, 10 * S]);
    ctx.strokeStyle = rgba(ink, 0.16);
    ctx.lineWidth = S;
    ctx.beginPath();
    ctx.arc(gx, gy, R * 2.7, 0, TAU);
    ctx.stroke();
    ctx.restore();
    const [nx, ny] = k.portrait ? [w * 0.18, h * 0.62] : [w * 0.9, h * 0.8];
    k.glow(
      () => {
        for (let i = 0; i <= 6; i++) {
          const aa = (i * TAU) / 6;
          const px2 = nx + Math.cos(aa) * 46 * S;
          const py2 = ny + Math.sin(aa) * 46 * S;
          if (i) ctx.lineTo(px2, py2);
          else ctx.moveTo(px2, py2);
        }
        circle(nx, ny, 24 * S);
        circle(nx, ny, 40 * S);
      },
      ink2,
      glowLayers,
    );
    const marks = k.portrait
      ? [[0.12, 0.3], [0.86, 0.44], [0.2, 0.92]]
      : [[0.05, 0.22], [0.24, 0.1], [0.66, 0.9], [0.95, 0.56], [0.36, 0.72]];
    ctx.strokeStyle = rgba(P.cyan, 0.5);
    ctx.lineWidth = 1.2 * S;
    ctx.beginPath();
    for (const [mx, my] of marks) {
      const x = Math.round((mx * w) / (100 * S)) * 100 * S;
      const y = Math.round((my * h) / (100 * S)) * 100 * S;
      ctx.moveTo(x - 12 * S, y);
      ctx.lineTo(x + 12 * S, y);
      ctx.moveTo(x, y - 12 * S);
      ctx.lineTo(x, y + 12 * S);
      circle(x, y, 7 * S);
    }
    ctx.stroke();
    const [px, py] = k.portrait ? [w * 0.28, h * 0.16] : [w * 0.12, h * 0.8];
    const pr = 120 * S;
    k.glow(
      () => {
        ctx.moveTo(px - pr, py);
        ctx.arc(px, py, pr, Math.PI, TAU);
        ctx.lineTo(px - pr, py);
        for (let deg = 0; deg <= 180; deg += 10) {
          const aa = Math.PI + (deg * Math.PI) / 180;
          const len = deg % 30 === 0 ? 18 : 9;
          ctx.moveTo(px + Math.cos(aa) * pr, py + Math.sin(aa) * pr);
          ctx.lineTo(px + Math.cos(aa) * (pr - len * S), py + Math.sin(aa) * (pr - len * S));
        }
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(Math.PI * 1.3) * pr * 1.25, py + Math.sin(Math.PI * 1.3) * pr * 1.25);
      },
      rgba(P.cyan, 1),
      glowLayers,
    );
    const [lx1, lx2, ly] = k.portrait ? [w * 0.1, w * 0.9, h * 0.04] : [w * 0.04, w * 0.3, h * 0.94];
    k.glow(
      () => {
        ctx.moveTo(lx1, ly);
        ctx.lineTo(lx2, ly);
        for (const [x, s] of [[lx1, 1], [lx2, -1]]) {
          ctx.moveTo(x + s * 12 * S, ly - 6 * S);
          ctx.lineTo(x, ly);
          ctx.lineTo(x + s * 12 * S, ly + 6 * S);
          ctx.moveTo(x, ly - 22 * S);
          ctx.lineTo(x, ly + 8 * S);
        }
      },
      ink2,
      glowLayers,
    );
    ctx.strokeStyle = rgba(ink, 0.35);
    ctx.lineWidth = S;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10 * S) {
      const len = Math.round(x / (10 * S)) % 5 === 0 ? 14 : 7;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, len * S);
    }
    ctx.stroke();
    k.bloom(5 * S, 0.4);
    k.vignette(0.55);
  }

  // Experience: growth rings, a brighter "year" every few rings.
  function experience(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#090604", "#0c0805");
    const [cx, cy] = k.portrait ? [w * 0.5, h * 1.1] : [w * 1.0, h * 1.06];
    k.blob(cx, cy, Math.max(w, h) * 0.7, P.amber, 0.16);
    ctx.globalCompositeOperation = "lighter";
    const maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) + 40 * S;
    const cols = [P.gold, P.amber, P.orange, hex("#b45309")];
    const years = [];
    let r = 30 * S;
    let ring = 0;
    while (r < maxR) {
      ring++;
      r += (12 + rand() * 18) * S;
      const year = ring % 7 === 0;
      const t = r / maxR;
      const c = ramp(cols, t);
      const al = (year ? 0.55 : 0.12 + rand() * 0.18) * (1 - t * 0.55);
      const rr = r;
      const rn = ring;
      const draw = () => {
        for (let s = 0; s <= 900; s++) {
          const th = (s / 900) * TAU;
          const wob = 1 + 0.045 * k.fbm(Math.cos(th) * 1.3 + 5, Math.sin(th) * 1.3 + 5, 3) + 0.012 * k.noise(th * 6, rn * 0.3);
          const x = cx + Math.cos(th) * rr * wob;
          const y = cy + Math.sin(th) * rr * wob;
          if (s) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
      };
      if (year) {
        years.push(rr);
        k.glow(draw, rgba(c, 1), [
          { blur: 10 * S, width: 8 * S, alpha: al * 0.4 },
          { blur: 0, width: 1.8 * S, alpha: al },
        ]);
      } else {
        ctx.strokeStyle = rgba(c, al);
        ctx.lineWidth = (0.6 + rand() * 1.2) * S;
        ctx.beginPath();
        draw();
        ctx.stroke();
      }
    }
    for (const yr of years) {
      if (rand() < 0.4) continue;
      const th = k.portrait ? Math.PI * (1.15 + rand() * 0.7) : Math.PI * (1.02 + rand() * 0.46);
      const x = cx + Math.cos(th) * yr;
      const y = cy + Math.sin(th) * yr;
      if (x < 0 || x > w || y < 0 || y > h) continue;
      k.blob(x, y, 40 * S, P.gold, 0.35);
      k.dot(x, y, 3.2 * S, WHITE, 0.95);
    }
    k.bloom(8 * S, 0.5);
    k.vignette(0.55);
  }

  // AI Lab: a neural network with a few signals passing through.
  function aiLab(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#07050c", "#0b0614");
    k.blob(w * 0.5, h * 0.5, Math.max(w, h) * 0.55, P.violet, 0.12);
    k.blob(w * 0.12, h * 0.2, w * 0.4, P.fuchsia, 0.1);
    k.blob(w * 0.9, h * 0.85, w * 0.4, P.cyan, 0.1);
    const counts = k.portrait ? [4, 6, 7, 7, 6, 4] : [6, 9, 12, 12, 9, 6];
    const L = counts.length;
    const layers = counts.map((n, li) => {
      const along = 0.08 + (li / (L - 1)) * 0.84;
      return Array.from({ length: n }, (_, i) => {
        const across = ((i + 0.5) / n) * 0.84 + 0.08 + (rand() - 0.5) * 0.02;
        return k.portrait ? { x: across * w, y: along * h } : { x: along * w, y: across * h };
      });
    });
    const curve = (a, b) => {
      ctx.moveTo(a.x, a.y);
      if (k.portrait) {
        const my = (a.y + b.y) / 2;
        ctx.bezierCurveTo(a.x, my, b.x, my, b.x, b.y);
      } else {
        const mx = (a.x + b.x) / 2;
        ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
      }
    };
    const colAt = (li) => ramp([P.fuchsia, P.violet, P.blue, P.cyan], li / (L - 2));
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = S;
    for (let li = 0; li < L - 1; li++) {
      for (const a of layers[li]) {
        for (const b of layers[li + 1]) {
          ctx.strokeStyle = rgba(colAt(li), (0.025 + rand() * 0.05) * k.calm((a.x + b.x) / 2));
          ctx.beginPath();
          curve(a, b);
          ctx.stroke();
        }
      }
    }
    for (let p = 0; p < 6; p++) {
      const chain = layers.map((ly) => k.pick(ly));
      const c = k.pick([P.fuchsia, P.cyan, P.violet]);
      k.glow(
        () => {
          for (let i = 0; i < chain.length - 1; i++) curve(chain[i], chain[i + 1]);
        },
        k.across(c, 1),
        [
          { blur: 12 * S, width: 10 * S, alpha: 0.16 },
          { blur: 0, width: 1.6 * S, alpha: 0.6 },
        ],
      );
      for (const n of chain) n.active = true;
    }
    for (const ly of layers) {
      for (const n of ly) {
        const al = k.calm(n.x);
        k.blob(n.x, n.y, (n.active ? 56 : 28) * S, n.active ? P.fuchsia : P.violet, (n.active ? 0.24 : 0.1) * al);
        ctx.strokeStyle = rgba(mix(P.violet, WHITE, 0.4), (n.active ? 0.9 : 0.45) * al);
        ctx.lineWidth = 1.6 * S;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 7 * S, 0, TAU);
        ctx.stroke();
        k.dot(n.x, n.y, (n.active ? 3.4 : 2.2) * S, WHITE, (n.active ? 1 : 0.6) * al);
      }
    }
    k.bloom(10 * S, 0.45);
    k.vignette(0.55);
  }

  // Playground: neon arcade blocks falling through a pixel grid.
  function playground(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#08060f", "#0c0718");
    k.blob(w * 0.15, h * 0.2, w * 0.45, P.pink, 0.12);
    k.blob(w * 0.85, h * 0.8, w * 0.45, P.cyan, 0.12);
    k.blob(w * 0.8, h * 0.15, w * 0.35, P.lime, 0.06);
    const c = 26 * S;
    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= w; x += c) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = 0; y <= h; y += c) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    const shapes = [
      [[0, 0], [1, 0], [2, 0], [3, 0]],
      [[0, 0], [1, 0], [0, 1], [1, 1]],
      [[0, 0], [1, 0], [2, 0], [1, 1]],
      [[1, 0], [2, 0], [0, 1], [1, 1]],
      [[0, 0], [1, 0], [1, 1], [2, 1]],
      [[0, 0], [0, 1], [0, 2], [1, 2]],
      [[1, 0], [1, 1], [1, 2], [0, 2]],
    ];
    const neon = [P.pink, hex("#facc15"), P.cyan, P.lime, P.violet, P.orange];
    const cell = (i, j, col, al) => {
      const x = i * c;
      const y = j * c;
      const pad = 2.5 * S;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      k.blob(x + c / 2, y + c / 2, c * 1.4, col, 0.2 * al);
      ctx.restore();
      ctx.fillStyle = rgba(col, 0.85 * al);
      ctx.beginPath();
      ctx.roundRect(x + pad, y + pad, c - 2 * pad, c - 2 * pad, 5 * S);
      ctx.fill();
      ctx.fillStyle = rgba(WHITE, 0.4 * al);
      ctx.beginPath();
      ctx.roundRect(x + 2 * pad, y + 2 * pad, (c - 4 * pad) * 0.5, 3 * S, 1.5 * S);
      ctx.fill();
    };
    const rot = (x, y, r) => [[x, y], [-y, x], [-x, -y], [y, -x]][r];
    const taken = new Set();
    const pieces = Math.round(30 * k.area);
    for (let p = 0, tries = 0; p < pieces && tries < 600; tries++) {
      const gi = Math.floor(rand() * (w / c));
      const gj = Math.floor(rand() * (h / c));
      const al = k.calm(gi * c);
      if (rand() > al) continue;
      const r = Math.floor(rand() * 4);
      const cells = k.pick(shapes).map(([x, y]) => rot(x, y, r));
      // Keep a free cell around every piece (trails included) so none overlap.
      const zone = [];
      for (const [x, y] of cells) {
        for (let ox = -1; ox <= 1; ox++) for (let oy = -6; oy <= 1; oy++) zone.push(`${gi + x + ox},${gj + y + oy}`);
      }
      if (zone.some((key) => taken.has(key))) continue;
      zone.forEach((key) => taken.add(key));
      p++;
      const col = k.pick(neon);
      const topByCol = new Map();
      for (const [x, y] of cells) topByCol.set(x, Math.min(y, topByCol.get(x) ?? Infinity));
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const [x, y] of topByCol) {
        const g = ctx.createLinearGradient(0, (gj + y - 5) * c, 0, (gj + y) * c);
        g.addColorStop(0, rgba(col, 0));
        g.addColorStop(1, rgba(col, 0.14 * al));
        ctx.fillStyle = g;
        ctx.fillRect((gi + x) * c + 3 * S, (gj + y - 5) * c, c - 6 * S, 5 * c);
      }
      ctx.restore();
      for (const [x, y] of cells) cell(gi + x, gj + y, col, 0.15 + 0.85 * al);
    }
    const heart = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
    const hearts = k.portrait ? [[0.8, 0.12], [0.14, 0.9]] : [[0.9, 0.12], [0.06, 0.6], [0.93, 0.78]];
    for (const [hx, hy] of hearts) {
      const px = 7 * S;
      heart.forEach((row, j) =>
        [...row].forEach((bit, i) => {
          if (bit === "1") {
            ctx.fillStyle = rgba(P.pink, 0.9);
            ctx.fillRect(hx * w + i * px, hy * h + j * px, px - S, px - S);
          }
        }),
      );
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      k.blob(hx * w + 3.5 * px, hy * h + 3 * px, 60 * S, P.pink, 0.3);
      ctx.restore();
    }
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 160 * k.area; i++) {
      const s = (2 + rand() * 4) * S;
      const x = rand() * w;
      ctx.fillStyle = rgba(k.pick([...neon, WHITE]), (0.3 + rand() * 0.6) * k.calm(x));
      ctx.fillRect(x, rand() * h, s, s);
    }
    k.bloom(8 * S, 0.55);
    k.vignette(0.55);
  }

  // Code: an editor minimap — lines of syntax-coloured tokens.
  function code(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#06070c", "#080a11");
    k.blob(w * 0.2, h * 0.3, w * 0.45, P.blue, 0.12);
    k.blob(w * 0.8, h * 0.75, w * 0.45, P.violet, 0.12);
    const syntax = {
      kw: hex("#c792ea"),
      fn: hex("#82aaff"),
      str: hex("#c3e88d"),
      num: hex("#f78c6c"),
      op: hex("#89ddff"),
      txt: hex("#a6accd"),
    };
    const bag = ["txt", "txt", "txt", "txt", "kw", "kw", "fn", "fn", "fn", "str", "str", "op", "op", "num"];
    const column = (x0, width, scale, alpha, blur) => {
      ctx.save();
      if (blur) ctx.filter = `blur(${blur}px)`;
      const lh = 17 * S * scale;
      const th = 7 * S * scale;
      const unit = 9 * S * scale;
      let indent = 0;
      for (let y = lh * (0.5 + rand()); y < h; y += lh) {
        if (rand() < 0.1) continue;
        const r = rand();
        if (r < 0.2 && indent < 6) indent++;
        else if (r < 0.38 && indent > 0) indent--;
        let x = x0 + indent * unit * 2;
        if (rand() < 0.07) {
          ctx.fillStyle = rgba([84, 110, 122], alpha * 0.8);
          ctx.beginPath();
          ctx.roundRect(x, y, Math.min(x0 + width - x, (40 + rand() * 200) * S * scale), th, th / 2);
          ctx.fill();
          continue;
        }
        const n = 1 + Math.floor(rand() * 5);
        for (let t = 0; t < n; t++) {
          const tw = (12 + rand() ** 2 * 90) * S * scale;
          if (x + tw > x0 + width) break;
          ctx.fillStyle = rgba(syntax[k.pick(bag)], alpha);
          ctx.beginPath();
          ctx.roundRect(x, y, tw, th, th / 2);
          ctx.fill();
          x += tw + unit * 0.7;
        }
      }
      ctx.restore();
    };
    if (k.portrait) {
      column(w * 0.05, w * 0.9, 1.2, 0.34, 0);
    } else {
      column(w * 0.3, w * 0.4, 0.7, 0.14, 2 * S);
      column(w * 0.03, w * 0.2, 1.1, 0.55, 0);
      column(w * 0.78, w * 0.2, 1.1, 0.55, 0);
    }
    ctx.globalCompositeOperation = "lighter";
    const cursorY = h * (k.portrait ? 0.3 : 0.42);
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, rgba(P.blue, 0.1));
    g.addColorStop(0.5, rgba(P.blue, 0.02));
    g.addColorStop(1, rgba(P.blue, 0.1));
    ctx.fillStyle = g;
    ctx.fillRect(0, cursorY - 10 * S, w, 22 * S);
    k.glow(
      () => {
        const cx = k.portrait ? w * 0.42 : w * 0.18;
        ctx.moveTo(cx, cursorY - 8 * S);
        ctx.lineTo(cx, cursorY + 10 * S);
      },
      rgba(P.sky, 1),
      [
        { blur: 6 * S, width: 8 * S, alpha: 0.5 },
        { blur: 0, width: 2.5 * S, alpha: 1 },
      ],
    );
    k.bloom(6 * S, 0.45);
    k.vignette(0.6);
  }

  // Now: dawn over a neon horizon.
  function now(ctx, w, h, k) {
    const { rand, S } = k;
    const hz = h * (k.portrait ? 0.68 : 0.64);
    const sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, "#05040c");
    sky.addColorStop(0.55, "#140a26");
    sky.addColorStop(0.85, "#3a0f3a");
    sky.addColorStop(1, "#6b1d4a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, hz);
    const ground = ctx.createLinearGradient(0, hz, 0, h);
    ground.addColorStop(0, "#1a0822");
    ground.addColorStop(1, "#05030a");
    ctx.fillStyle = ground;
    ctx.fillRect(0, hz, w, h - hz);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 500 * k.area; i++) {
      const y = rand() ** 1.6 * hz * 0.8;
      k.dot(rand() * w, y, (0.3 + rand() ** 4 * 1.2) * S, WHITE, (0.15 + rand() * 0.6) * (1 - y / hz));
    }
    const sx = k.portrait ? w * 0.5 : w * 0.86;
    const R = k.portrait ? w * 0.3 : 200 * S;
    const sy = hz - R * 0.45;
    k.blob(sx, hz, R * 3.2, P.orange, 0.22);
    k.blob(sx, hz, R * 1.8, P.pink, 0.25);
    ctx.globalCompositeOperation = "source-over";
    const sun = document.createElement("canvas");
    sun.width = w;
    sun.height = h;
    const sc = sun.getContext("2d");
    const sg = sc.createLinearGradient(0, sy - R, 0, hz);
    sg.addColorStop(0, "#ffe08a");
    sg.addColorStop(0.4, "#ffa45c");
    sg.addColorStop(0.75, "#ff6aa2");
    sg.addColorStop(1, "#e0409a");
    sc.fillStyle = sg;
    sc.beginPath();
    sc.arc(sx, sy, R, 0, TAU);
    sc.fill();
    sc.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 7; i++) {
      const y = sy - R * (0.12 - i * 0.075);
      sc.fillRect(sx - R - 2, y, 2 * R + 4, (2 + i * 1.8) * S);
    }
    sc.fillRect(0, hz, w, h - hz);
    ctx.drawImage(sun, 0, 0);
    const ridge = (base, amp, freq, seed, fill, rimAlpha) => {
      const pts = [];
      for (let x = -10; x <= w + 10; x += 6) {
        pts.push([x, base - amp * Math.max(0, k.fbm(x * freq + seed, seed, 4) + 0.35)]);
      }
      ctx.fillStyle = fill;
      ctx.beginPath();
      k.line(pts);
      ctx.lineTo(w + 10, hz);
      ctx.lineTo(-10, hz);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      k.glow(() => k.line(pts), rgba(P.pink, 1), [
        { blur: 6 * S, width: 5 * S, alpha: rimAlpha * 0.4 },
        { blur: 0, width: 1.2 * S, alpha: rimAlpha },
      ]);
      ctx.restore();
    };
    ridge(hz, 150 * S, 0.0024 / S, 11, "#12081c", 0.35);
    ridge(hz, 90 * S, 0.004 / S, 23, "#0b0513", 0.5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, hz, w, h - hz);
    ctx.clip();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 1.4 * S;
    for (let i = -140; i <= 140; i++) {
      ctx.strokeStyle = rgba(P.pink, 0.35);
      ctx.beginPath();
      ctx.moveTo(sx + i * 14 * S, hz);
      ctx.lineTo(sx + i * 190 * S, h + 40 * S);
      ctx.stroke();
    }
    for (let j = 1; j <= 18; j++) {
      const t = (j / 18) ** 2.3;
      ctx.strokeStyle = rgba(P.pink, 0.08 + 0.42 * t);
      ctx.beginPath();
      ctx.moveTo(0, hz + (h - hz) * t);
      ctx.lineTo(w, hz + (h - hz) * t);
      ctx.stroke();
    }
    ctx.translate(sx, hz);
    ctx.scale(1, 3.2);
    const refl = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.8);
    refl.addColorStop(0, rgba(P.orange, 0.3));
    refl.addColorStop(1, rgba(P.orange, 0));
    ctx.fillStyle = refl;
    ctx.fillRect(-R, 0, R * 2, R);
    ctx.restore();
    k.bloom(12 * S, 0.6);
    k.vignette(0.5);
  }

  // Resume: fine guilloche rosettes, like on a certificate.
  function resume(ctx, w, h, k) {
    const { S } = k;
    k.fill("#07070a", "#09090d");
    const gold = hex("#d4a857");
    const steel = hex("#7aa2f7");
    const rosette = (cx, cy, R, n, col, al, p, q) => {
      ctx.strokeStyle = rgba(col, al);
      ctx.lineWidth = 0.8 * S;
      for (let i = 0; i < n; i++) {
        const ph = (i / n) * TAU;
        ctx.beginPath();
        for (let s = 0; s <= 1400; s++) {
          const th = (s / 1400) * TAU;
          const r = R * (0.68 + 0.16 * Math.sin(p * th + ph) + 0.08 * Math.sin(q * th - 2 * ph));
          const x = cx + Math.cos(th) * r;
          const y = cy + Math.sin(th) * r;
          if (s) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    };
    ctx.globalCompositeOperation = "lighter";
    const [cx, cy, R] = k.portrait ? [w * 0.5, h * 0.84, w * 0.42] : [w * 0.86, h * 0.52, h * 0.36];
    k.blob(cx, cy, R * 1.6, gold, 0.08);
    rosette(cx, cy, R, 80, gold, 0.11, 7, 13);
    rosette(cx, cy, R * 0.62, 60, steel, 0.09, 9, 5);
    const [ax, ay, ar] = k.portrait ? [w * 0.12, h * 0.1, w * 0.18] : [w * 0.06, h * 0.12, h * 0.15];
    rosette(ax, ay, ar, 40, steel, 0.07, 6, 11);
    const by = k.portrait ? h * 0.06 : h * 0.9;
    ctx.lineWidth = 0.8 * S;
    for (let i = 0; i < 48; i++) {
      ctx.strokeStyle = rgba(i % 2 ? gold : steel, 0.09);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = by + Math.sin((x * 0.01) / S + i * 0.13) * 34 * S * (0.4 + 0.6 * Math.sin((x * 0.0016) / S + i * 0.04));
        if (x) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    k.bloom(4 * S, 0.35);
    k.vignette(0.55);
  }

  // Privacy: a hexagon mesh that forms a shield with a keyhole.
  function privacy(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#030907", "#050c0a");
    const [cx, cy, size] = k.portrait ? [w * 0.5, h * 0.72, w * 0.36] : [w * 0.8, h * 0.46, h * 0.32];
    k.blob(cx, cy, size * 2.2, P.emerald, 0.16);
    k.blob(w * 0.15, h * 0.8, w * 0.45, P.teal, 0.1);
    const half = (v) => (v < 0.1 ? 0.8 : 0.8 * Math.max(0, 1 - ((v - 0.1) / 1.0) ** 1.5));
    const topAt = (u) => -0.92 + 0.1 * (u / 0.8) ** 2;
    const shield = (x, y) => {
      const u = (x - cx) / size;
      const v = (y - cy) / size;
      if (v > 1.1) return 0;
      const d = Math.min(half(v) - Math.abs(u), v - topAt(u));
      return d <= 0 ? 0 : smooth(0, 0.12, d);
    };
    const s = 24 * S;
    const hw = Math.sqrt(3) * s;
    const vh = 1.5 * s;
    const hexPath = (x, y, r) => {
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + (i * TAU) / 6;
        if (i) ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        else ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.closePath();
    };
    ctx.globalCompositeOperation = "lighter";
    for (let row = -1; row * vh < h + s; row++) {
      for (let col = -1; col * hw < w + hw; col++) {
        const x = col * hw + (row % 2 ? hw / 2 : 0);
        const y = row * vh;
        const inS = shield(x, y);
        const n = k.fbm(x * 0.004, y * 0.004, 3);
        const I = (0.06 + 0.22 * clamp(n + 0.3)) * k.calm(x) + 0.7 * inS;
        ctx.strokeStyle = rgba(ramp([P.teal, P.emerald, P.ice], clamp(n + 0.5)), I * 0.6);
        ctx.lineWidth = 1.1 * S;
        ctx.beginPath();
        hexPath(x, y, s * 0.92);
        ctx.stroke();
        if ((inS > 0.5 && rand() < 0.4) || rand() < 0.015) {
          ctx.fillStyle = rgba(P.emerald, inS > 0.5 ? 0.14 + rand() * 0.2 : 0.07);
          ctx.beginPath();
          hexPath(x, y, s * 0.8);
          ctx.fill();
        }
      }
    }
    const outline = [];
    for (let v = -0.92; v <= 1.1; v += 0.02) outline.push([cx - half(v) * size, cy + v * size]);
    for (let v = 1.1; v >= -0.92; v -= 0.02) outline.push([cx + half(v) * size, cy + v * size]);
    k.glow(
      () => {
        k.line(outline);
        ctx.closePath();
      },
      rgba(P.ice, 1),
      [
        { blur: 14 * S, width: 12 * S, alpha: 0.25 },
        { blur: 0, width: 2 * S, alpha: 0.8 },
      ],
    );
    const kr = size * 0.13;
    const ky = cy - size * 0.12;
    k.glow(
      () => {
        ctx.moveTo(cx + kr, ky);
        ctx.arc(cx, ky, kr, 0, TAU);
        ctx.moveTo(cx - kr * 0.45, ky + kr * 0.8);
        ctx.lineTo(cx - kr * 0.8, ky + kr * 3);
        ctx.lineTo(cx + kr * 0.8, ky + kr * 3);
        ctx.lineTo(cx + kr * 0.45, ky + kr * 0.8);
      },
      rgba(P.ice, 1),
      [
        { blur: 10 * S, width: 10 * S, alpha: 0.3 },
        { blur: 0, width: 2.2 * S, alpha: 0.9 },
      ],
    );
    k.bloom(8 * S, 0.55);
    k.vignette(0.55);
  }

  // 404: lost in space — a black hole, and the signal glitches.
  function notFound(ctx, w, h, k) {
    const { rand, S } = k;
    k.fill("#030208", "#05030b");
    k.blob(w * 0.2, h * 0.3, w * 0.5, P.violet, 0.1);
    k.blob(w * 0.75, h * 0.45, w * 0.5, P.fuchsia, 0.08);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 2400 * k.area; i++) {
      const tint = rand() < 0.1 ? k.pick([P.ice, P.pink, P.violet]) : WHITE;
      k.dot(rand() * w, rand() * h, (0.3 + rand() ** 4 * 1.5) * S, tint, 0.1 + rand() * 0.6);
    }
    const [cx, cy] = k.portrait ? [w * 0.5, h * 0.34] : [w * 0.74, h * 0.42];
    const R = k.portrait ? w * 0.13 : 95 * S;
    const tilt = -0.2;
    const disk = document.createElement("canvas");
    disk.width = w;
    disk.height = h;
    const dc = disk.getContext("2d");
    dc.globalCompositeOperation = "lighter";
    const diskCols = [hex("#fff3d6"), P.orange, P.pink, P.fuchsia, P.violet];
    for (let i = 0; i < 160; i++) {
      const t = i / 160;
      const rx = R * (1.5 + t * 3.2);
      dc.strokeStyle = rgba(ramp(diskCols, t), (1 - t) ** 1.5 * 0.35);
      dc.lineWidth = (1 + rand() * 1.5) * S;
      dc.beginPath();
      dc.ellipse(cx, cy, rx, rx * 0.2, tilt, 0, TAU);
      dc.stroke();
    }
    const half = (upper) => {
      const L = Math.hypot(w, h);
      const d = [Math.cos(tilt), Math.sin(tilt)];
      const nrm = upper ? [Math.sin(tilt), -Math.cos(tilt)] : [-Math.sin(tilt), Math.cos(tilt)];
      ctx.save();
      ctx.beginPath();
      k.line([
        [cx - d[0] * L, cy - d[1] * L],
        [cx + d[0] * L, cy + d[1] * L],
        [cx + d[0] * L + nrm[0] * L, cy + d[1] * L + nrm[1] * L],
        [cx - d[0] * L + nrm[0] * L, cy - d[1] * L + nrm[1] * L],
      ]);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(disk, 0, 0);
      ctx.restore();
    };
    half(true);
    for (let i = 0; i < 40; i++) {
      const t = i / 40;
      ctx.strokeStyle = rgba(ramp(diskCols, t * 0.8), (1 - t) ** 2 * 0.3);
      ctx.lineWidth = 1.5 * S;
      ctx.beginPath();
      ctx.arc(cx, cy, R * (1.08 + t * 0.7), 0, TAU);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
    const hole = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.04);
    hole.addColorStop(0, "#000");
    hole.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = hole;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.04, 0, TAU);
    ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    k.glow(
      () => {
        ctx.moveTo(cx + R * 1.05, cy);
        ctx.arc(cx, cy, R * 1.05, 0, TAU);
      },
      rgba([255, 236, 210], 1),
      [
        { blur: 8 * S, width: 8 * S, alpha: 0.45 },
        { blur: 0, width: 1.6 * S, alpha: 0.9 },
      ],
    );
    half(false);
    k.bloom(14 * S, 0.6);
    const snap = document.createElement("canvas");
    snap.width = w;
    snap.height = h;
    snap.getContext("2d").drawImage(ctx.canvas, 0, 0);
    // Glitch: a few slices through the black hole shift sideways and split
    // into magenta/cyan. contrast() drops the dark sky, so only light splits.
    for (let i = 0; i < 7; i++) {
      const y = cy + (rand() - 0.5) * R * 4;
      const bh = (4 + rand() ** 2 * 30) * S;
      const off = (rand() < 0.5 ? -1 : 1) * (10 + rand() * 60) * S;
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(snap, 0, y, w, bh, off, y, w, bh);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.6;
      ctx.filter = "contrast(3) sepia(1) saturate(6) hue-rotate(250deg)";
      ctx.drawImage(snap, 0, y, w, bh, off - 8 * S, y, w, bh);
      ctx.filter = "contrast(3) sepia(1) saturate(6) hue-rotate(140deg)";
      ctx.drawImage(snap, 0, y, w, bh, off + 8 * S, y, w, bh);
      ctx.restore();
    }
    k.vignette(0.55);
  }

  // Shop: soft studio light for the Lumora demo store — satin ribbons, glossy
  // pearls and out-of-focus lights in the brand's blush and champagne.
  function shop(ctx, w, h, k) {
    const { rand, S } = k;
    const blush = hex("#f2a6c6");
    const champagne = hex("#e8c07d");
    const lilac = hex("#c4aaf0");
    const cream = hex("#ffece0");
    const plum = [26, 10, 28];
    k.fill("#190b16", "#2b101f");
    k.blob(w * 0.1, h * 0.16, w * 0.66, blush, 0.34);
    k.blob(w * 0.92, h * 0.82, w * 0.62, champagne, 0.26);
    k.blob(w * 0.8, h * 0.08, w * 0.46, lilac, 0.14);
    k.blob(w * 0.26, h * 1.0, w * 0.46, blush, 0.2);
    k.blob(w * 0.5, h * 0.5, w * 0.5, [140, 50, 80], 0.1);

    // Dappled light, as in the product pictures: soft leaf-shaped patches.
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.filter = `blur(${34 * S}px)`;
    for (let i = 0; i < 9; i++) {
      const x = w * (0.02 + rand() * 0.7);
      const y = h * (0.02 + rand() * 0.5);
      const len = w * (0.08 + rand() * 0.14);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.9 + rand() * 1.1);
      ctx.globalAlpha = 0.07 + rand() * 0.07;
      ctx.fillStyle = rgba(cream, 1);
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.quadraticCurveTo(0, -len * 0.4, len, 0);
      ctx.quadraticCurveTo(0, len * 0.4, -len, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Satin ribbon: dozens of hair-thin threads across a band whose width
    // twists as it flows. A highlight slides across the threads, which is what
    // makes silk look like silk; the band pinches to nothing where it turns
    // edge-on. No fills, so there are no hard edges.
    const silk = (pts, wid, c1, c2, alpha, phase, threads = 100) => {
      const c = k.spline(pts, 36);
      const n = c.length;
      const fr = c.map((q, i) => {
        const q0 = c[Math.max(0, i - 1)];
        const q1 = c[Math.min(n - 1, i + 1)];
        const dx = q1[0] - q0[0];
        const dy = q1[1] - q0[1];
        const len = Math.hypot(dx, dy) || 1;
        return { x: q[0], y: q[1], nx: -dy / len, ny: dx / len };
      });
      // The band narrows where it turns, but never to a needle (a needle reads
      // as a lightning bolt, not as cloth).
      const half = (t) => wid * 0.5 * (0.34 + 0.66 * Math.abs(Math.sin(t * Math.PI * 2.4 + phase))) * Math.sin(Math.PI * t) ** 0.5;
      // "screen" instead of additive blending: layers brighten each other but
      // approach white gradually and can never clip into a flat white band.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      k.glow(() => k.line(c), rgba(mix(c1, c2, 0.5), 1), [{ blur: 34 * S, width: wid * 0.45, alpha: alpha * 0.4 }]);
      ctx.restore();
      // threads go on their own layer, which is then softened a touch so the
      // individual strokes melt into one surface (no moire)
      const layer = document.createElement("canvas");
      layer.width = w;
      layer.height = h;
      const lc = layer.getContext("2d");
      lc.globalCompositeOperation = "screen";
      // butt caps: round ones overlap at every joint and show as a string of beads
      lc.lineCap = "butt";
      for (let j = 0; j < threads; j++) {
        const u = (j / (threads - 1)) * 2 - 1;
        for (let i = 0; i < n - 1; i++) {
          const t0 = i / (n - 1);
          const t1 = (i + 1) / (n - 1);
          const hl = Math.sin(t0 * 5 + phase) * 0.75;
          const sheen = 0.2 + 0.8 * Math.exp(-(((u - hl) / 0.4) ** 2));
          const edge = 1 - 0.55 * Math.abs(u) ** 3;
          const col = mix(c1, c2, t0);
          // ~3 threads overlap at every pixel, so each one is faint
          const a = alpha * 0.16 * sheen * edge * Math.sin(Math.PI * t0) ** 0.6;
          if (a < 0.002) continue;
          const f0 = fr[i];
          const f1 = fr[i + 1];
          const h0 = half(t0) * u;
          const h1 = half(t1) * u;
          lc.strokeStyle = rgba(mix(col, WHITE, 0.3 * sheen), a);
          lc.lineWidth = (1.8 + 1.6 * sheen) * S;
          lc.beginPath();
          lc.moveTo(f0.x + f0.nx * h0, f0.y + f0.ny * h0);
          lc.lineTo(f1.x + f1.nx * h1, f1.y + f1.ny * h1);
          lc.stroke();
        }
      }
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.filter = `blur(${1.4 * S}px)`;
      ctx.drawImage(layer, 0, 0);
      ctx.restore();
    };
    const at = (arr) => arr.map(([x, y]) => [x * w, y * h]);
    if (k.portrait) {
      silk(at([[-0.08, 0.1], [0.28, 0.17], [0.62, 0.1], [0.9, 0.17], [1.08, 0.13]]), 170 * S, blush, champagne, 0.5, 0.4);
      silk(at([[1.08, 0.9], [0.74, 0.84], [0.42, 0.9], [0.14, 0.84], [-0.08, 0.88]]), 190 * S, champagne, blush, 0.46, 2.1);
    } else {
      silk(at([[-0.06, -0.02], [0.07, 0.24], [0.03, 0.5], [0.1, 0.76], [0.06, 1.04]]), 210 * S, blush, lilac, 0.5, 0.4);
      silk(at([[1.06, 0.14], [0.95, 0.4], [0.98, 0.64], [0.9, 0.88], [0.95, 1.06]]), 230 * S, champagne, blush, 0.46, 2.1);
      silk(at([[0.2, 1.06], [0.36, 0.96], [0.55, 1.0], [0.72, 0.93], [0.88, 1.03]]), 150 * S, lilac, champagne, 0.36, 3.7);
      silk(at([[0.7, -0.06], [0.8, 0.07], [0.76, 0.19], [0.88, 0.3]]), 120 * S, champagne, lilac, 0.34, 5.2);
    }

    // Bokeh: soft out-of-focus lights, brighter at the rim like a real lens.
    ctx.globalCompositeOperation = "lighter";
    const nb = Math.round(50 * Math.sqrt(k.area));
    for (let i = 0; i < nb; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = (8 + rand() ** 2.2 * 76) * S;
      const c = k.pick([blush, champagne, cream, lilac, blush]);
      // squared: the text column in the middle stays almost clear of bokeh
      const a = (0.07 + rand() * 0.15) * k.calm(x) ** 2;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(c, a * 0.4));
      g.addColorStop(0.78, rgba(c, a * 0.85));
      g.addColorStop(0.93, rgba(c, a * 1.2));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }

    // Pearls: glossy spheres, gathered towards the edges; some blurred for depth.
    ctx.globalCompositeOperation = "source-over";
    const pearl = (x, y, r, tint, a, blur) => {
      ctx.save();
      if (blur) ctx.filter = `blur(${blur}px)`;
      ctx.globalAlpha = a;
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.04, x, y, r);
      g.addColorStop(0, rgba(mix(tint, WHITE, 0.9), 1));
      g.addColorStop(0.3, rgba(mix(tint, WHITE, 0.3), 1));
      g.addColorStop(0.75, rgba(mix(tint, plum, 0.45), 1));
      g.addColorStop(1, rgba(mix(tint, plum, 0.8), 1));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
      // thin rim light on the shadow side + the specular dot
      ctx.strokeStyle = rgba(WHITE, 0.24);
      ctx.lineWidth = Math.max(1, r * 0.05);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.93, Math.PI * 0.05, Math.PI * 0.55);
      ctx.stroke();
      k.dot(x - r * 0.38, y - r * 0.42, r * 0.13, WHITE, 0.95);
      ctx.restore();
    };
    const np = Math.round(28 * Math.sqrt(k.area));
    for (let i = 0; i < np; i++) {
      const edge = rand() < 0.5 ? rand() ** 1.7 * 0.22 : 1 - rand() ** 1.7 * 0.22;
      const x = (k.portrait ? rand() : edge) * w;
      const y = rand() * h;
      const r = (10 + rand() ** 2 * 56) * S;
      const blur = rand() < 0.4 ? (1 + rand() * 4) * S : 0;
      pearl(x, y, r, k.pick([blush, champagne, cream, lilac]), (0.4 + rand() * 0.5) * k.calm(x) ** 1.5, blur);
    }

    // Sparkles: four-point glints with a soft halo.
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 18; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const L = (7 + rand() * 20) * S;
      const a = (0.3 + rand() * 0.5) * k.calm(x);
      k.blob(x, y, L * 1.6, cream, a * 0.35);
      k.glow(
        () => {
          ctx.moveTo(x - L, y);
          ctx.lineTo(x + L, y);
          ctx.moveTo(x, y - L);
          ctx.lineTo(x, y + L);
        },
        rgba(cream, 1),
        [
          { blur: 3 * S, width: 3 * S, alpha: a * 0.5 },
          { blur: 0, width: 1 * S, alpha: a },
        ],
      );
      k.dot(x, y, 1.8 * S, WHITE, a);
    }
    k.bloom(10 * S, 0.55);
    k.vignette(0.5);
  }

  const ARTS = {
    home,
    about,
    services,
    process,
    contact,
    skills,
    automation,
    stack,
    tools,
    experience,
    "ai-lab": aiLab,
    playground,
    code,
    now,
    resume,
    privacy,
    shop,
    "not-found": notFound,
  };

  window.artIds = Object.keys(ARTS);
  window.renderArt = (id, w, h, quality = 0.8) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ARTS[id](ctx, w, h, makeKit(ctx, w, h, hashString(id)));
    return canvas.toDataURL("image/webp", quality);
  };
})();
