// Renders the Lumora catalogue pictures in headless Chromium (WebGL) with
// three.js and saves them under public/shop-art.
//
//   npm run shop-art                 — everything
//   npm run shop-art -- <filter>     — only pictures whose id contains <filter>
//                                      (ids look like products/<slug>-1, categories/<slug>, hero)
//
// Env:
//   SHOP_ART_GPU=1        use the real GPU instead of the software rasteriser
//                         (about 10–20× faster; the picture is the same)
//   SHOP_ART_OUT=<dir>    write somewhere else (previews)
//   SHOP_ART_PNG=1        lossless PNG instead of WebP
//   SHOP_ART_SAMPLES=n    frames averaged per picture (default 64)
//   SHOP_ART_QUALITY=q    WebP quality 0–1 (default 0.92: at 0.84 the soft gradients band)
//   SHOP_ART_VIEWS=1,2    only these product views (1 hero, 2 detail, 3 pack)
//   SHOP_ART_SHEET=1      also write _sheet.jpg, a contact sheet of the run
//
// Product names, volumes and the catalogue itself come from
// src/content/shop.ts (Node runs TypeScript directly, v22.18+); the art
// direction — packaging, colours, props — is in specs.mjs.
import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { shopCategories, shopProducts } from "../../src/content/shop.ts";
import { categoryArt, heroArt, productArt } from "./specs.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = process.env.SHOP_ART_OUT ? path.resolve(process.env.SHOP_ART_OUT) : path.join(root, "public/shop-art");
const png = process.env.SHOP_ART_PNG === "1";
const ext = png ? "png" : "webp";

// ------------------------------------------------------------------- jobs
// «Увлажняющий крем «Облако»» → type "Увлажняющий крем", name "Облако".
const labelOf = (p) => {
  const m = p.name.match(/^(.*?)\s*«(.+)»\s*$/);
  return { name: m ? m[2] : p.name, type: m ? m[1] : "", volume: p.volume };
};
const bySlug = new Map(shopProducts.map((p) => [p.slug, p]));

for (const slug of Object.keys(productArt)) {
  if (!bySlug.has(slug)) console.warn(`warning: specs.mjs has "${slug}" but shop.ts doesn't`);
}

const views = (process.env.SHOP_ART_VIEWS ?? "1,2,3").split(",").map(Number);
const jobs = [];
for (const p of shopProducts) {
  const art = productArt[p.slug];
  if (!art) throw new Error(`No art spec for product "${p.slug}" — add it to scripts/shop-art/specs.mjs`);
  // The page tints the card from shop.ts; the picture is tinted from specs.mjs.
  // They must agree, or the card's glow won't match its own image.
  if (art.look.hue !== p.hue) throw new Error(`"${p.slug}": hue ${p.hue} in shop.ts but ${art.look.hue} in specs.mjs`);
  const spec = { ...art, label: labelOf(p) };
  for (const view of views) jobs.push({ id: `products/${p.slug}-${view}`, kind: "product", view, spec });
}
for (const c of shopCategories) {
  const art = categoryArt[c.slug];
  if (!art) throw new Error(`No category art for "${c.slug}"`);
  if (art.look.hue !== c.hue) throw new Error(`category "${c.slug}": hue ${c.hue} in shop.ts but ${art.look.hue} in specs.mjs`);
  // an item is a slug, or { slug, h } to override its standing height
  const items = art.items.map((it) => {
    const { slug, h } = typeof it === "string" ? { slug: it } : it;
    return { ...productArt[slug], ...(h ? { lineupHeight: h } : {}), label: labelOf(bySlug.get(slug)) };
  });
  jobs.push({ id: `categories/${c.slug}`, kind: "category", view: 1, spec: { ...art, items } });
}

// the banner
jobs.push({
  id: "hero",
  kind: "hero",
  view: 1,
  spec: {
    ...heroArt,
    items: heroArt.items.map(({ slug, override, ...rest }) => ({
      ...rest,
      spec: { ...productArt[slug], ...override, label: labelOf(bySlug.get(slug)) },
    })),
  },
});

const filter = process.argv[2];
const todo = jobs.filter((j) => !filter || j.id.includes(filter));
if (!todo.length) {
  console.error(`No picture matches "${filter}". Ids look like: ${jobs.slice(0, 3).map((j) => j.id).join(", ")} …`);
  process.exit(1);
}

// ------------------------------------------------------------------ server
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
// Tiny static server: this folder at /, three.js at /vendor/three/.
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    const file = url.pathname.startsWith("/vendor/three/")
      ? path.join(root, "node_modules/three", url.pathname.slice("/vendor/three/".length))
      : path.join(here, url.pathname === "/" ? "stage.html" : url.pathname.slice(1));
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

// ------------------------------------------------------------------- render
const args = process.env.SHOP_ART_GPU === "1" ? ["--use-angle=d3d11", "--ignore-gpu-blocklist"] : [];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args });
const produced = [];
try {
  const page = await browser.newPage();
  page.on("console", (m) => {
    const t = m.text();
    // D3D shader-compiler chatter, not ours.
    if (!t.includes("X4122") && !t.includes("Program Info Log")) console.log("  [page]", t);
  });
  page.on("pageerror", (e) => console.error("  [page error]", e.message));
  await page.goto(`http://127.0.0.1:${port}/stage.html`);
  await page.waitForFunction(() => window.shopArtReady === true, null, { timeout: 60000 });

  let n = 0;
  for (const job of todo) {
    n++;
    const started = Date.now();
    const url = await page.evaluate((j) => window.shopArt.render(j), {
      ...job,
      png,
      samples: process.env.SHOP_ART_SAMPLES ? Number(process.env.SHOP_ART_SAMPLES) : undefined,
      quality: process.env.SHOP_ART_QUALITY ? Number(process.env.SHOP_ART_QUALITY) : undefined,
    });
    const bytes = Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
    const file = path.join(out, `${job.id}.${ext}`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, bytes);
    produced.push({ file, bytes });
    console.log(`[${n}/${todo.length}] ${path.relative(process.cwd(), file)}  ${Math.round(bytes.length / 1024)} KB  ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
} finally {
  await browser.close();
  server.close();
}

// -------------------------------------------------------------------- sheet
if (process.env.SHOP_ART_SHEET === "1" && produced.length) {
  const { default: sharp } = await import("sharp");
  const cols = Math.min(6, produced.length);
  const cell = 330;
  const rows = Math.ceil(produced.length / cols);
  const tiles = await Promise.all(
    produced.map(async (p, i) => ({
      input: await sharp(p.bytes).resize({ width: cell, height: Math.round(cell * 1.25), fit: "cover" }).png().toBuffer(),
      left: (i % cols) * cell,
      top: Math.floor(i / cols) * Math.round(cell * 1.25),
    })),
  );
  // JPEG on purpose: a big PNG full of film grain gets re-compressed (and
  // posterised) by image viewers; a JPEG sheet previews faithfully.
  const sheet = path.join(out, "_sheet.jpg");
  await sharp({ create: { width: cols * cell, height: rows * Math.round(cell * 1.25), channels: 3, background: "#111" } })
    .composite(tiles)
    .jpeg({ quality: 88 })
    .toFile(sheet);
  console.log(`sheet: ${sheet}`);
}
