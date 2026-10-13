// Art direction for every Lumora picture: which packaging, which colours,
// which props. Names, types and volumes on the labels are NOT here — they come
// from src/content/shop.ts, so the picture and the page always say the same.
//
// Colour rhythm: the 30 products walk round the colour wheel so that no two
// neighbours in the catalogue grid look alike; caps are mostly gold / rose gold
// so the brand reads as one family.

export const productArt = {
  // -------------------------------------------------------------- face care
  "face-cream-oblako": {
    kind: "jar", R: 0.62, H: 0.56, body: "#eef2fa", cap: "silver", finish: "satin",
    ink: "#52618a", accent: "#9aaad4",
    look: { hue: 222, sat: 0.3, lift: 0.03, plinth: { hue: 215, sat: 0.16, light: 0.8 } },
    props: ["droplets", "pearls"], stage: "cylinder",
  },
  "face-serum-siyanie": {
    kind: "dropper", R: 0.38, H: 0.9, body: "#e8892b", liquid: "#e9962f", cap: "gold", bulb: "#2a1d14",
    ink: "#fff3dc", accent: "#ffe2a8",
    look: { hue: 24, sat: 0.56, lift: 0.08, plinth: { hue: 30, sat: 0.36, light: 0.77 } },
    props: ["citrus", "droplets"], stage: "cylinder",
  },
  "face-gel-chistiy-list": {
    kind: "tube", R: 0.3, H: 1.2, body: "#bfeadb", cap: "white", finish: "gloss",
    ink: "#2f6b5a", accent: "#5fb59b",
    look: { hue: 160, sat: 0.34, lift: 0.04, plinth: { hue: 150, sat: 0.18, light: 0.78 } },
    props: ["branch", "droplets"], stage: "cylinder",
  },
  "face-mask-regeneratsiya": {
    kind: "jar", R: 0.66, H: 0.5, lidH: 0.2, body: "#5b3f8c", cap: "gold", finish: "gloss",
    ink: "#f1e6ff", accent: "#e8c780",
    look: { hue: 275, sat: 0.38, plinth: { hue: 268, sat: 0.18, light: 0.64 } },
    props: ["pearls", "lavender"], stage: "steps",
  },
  "face-toner-balans": {
    kind: "bottle", R: 0.36, H: 1.15, body: "#a8e6e4", liquid: "#6fcdd2", cap: "silver", capKind: "flip", finish: "glass", cartonBody: "#2f8f9b",
    ink: "#ffffff", accent: "#e2fffd",
    look: { hue: 188, sat: 0.36, lift: 0.04, plinth: { hue: 190, sat: 0.14, light: 0.8 } },
    props: ["droplets", "pebbles"], stage: "cylinder",
  },

  // -------------------------------------------------------------- body care
  "body-butter-shelk": {
    kind: "jar", R: 0.74, H: 0.62, lidH: 0.22, body: "#efe1cf", cap: "champagne", finish: "satin",
    ink: "#7b5a3a", accent: "#b98c4e",
    look: { hue: 22, sat: 0.3, lift: 0.08, plinth: { hue: 26, sat: 0.22, light: 0.77 } },
    props: ["pebbles"], stage: "steps",
  },
  "body-scrub-coffee-ritual": {
    kind: "jar", R: 0.68, H: 0.66, lidH: 0.2, body: "#6d4430", cap: "copper", finish: "matte",
    ink: "#f6e3cf", accent: "#d9a577",
    look: { hue: 22, sat: 0.34, lift: -0.02, plinth: { hue: 25, sat: 0.22, light: 0.58 } },
    props: ["beans"], stage: "cylinder",
  },
  "hand-lotion-barhat": {
    kind: "tube", R: 0.27, H: 1.05, body: "#f7c4b2", cap: "rosegold", finish: "satin",
    ink: "#7a3f33", accent: "#c97e6b",
    look: { hue: 10, sat: 0.32, lift: 0.03, plinth: { hue: 14, sat: 0.2, light: 0.78 } },
    props: ["pearls", "droplets"], stage: "cylinder",
  },
  "shower-gel-sea-breeze": {
    kind: "bottle", R: 0.4, H: 1.2, body: "#6aa7e0", cap: "white", capKind: "flip", finish: "gloss",
    ink: "#ffffff", accent: "#d6eaff",
    look: { hue: 205, sat: 0.38, lift: 0.02, plinth: { hue: 205, sat: 0.14, light: 0.8 } },
    props: ["droplets", "pebbles"], stage: "cylinder",
  },
  "body-cream-tonus": {
    kind: "bottle", R: 0.38, H: 1.1, body: "#b8e07a", cap: "white", capKind: "pump", finish: "satin",
    ink: "#2c4a1b", accent: "#5f8f33",
    look: { hue: 95, sat: 0.32, lift: 0.03, plinth: { hue: 90, sat: 0.16, light: 0.78 } },
    props: ["beans", "branch"], stage: "cylinder",
  },

  // ------------------------------------------------------------------- hair
  "shampoo-obyom": {
    kind: "bottle", R: 0.4, H: 1.3, body: "#c9b8ff", cap: "silver", capKind: "flip", finish: "satin",
    ink: "#3e2f78", accent: "#7e66cf",
    look: { hue: 250, sat: 0.34, lift: 0.03, plinth: { hue: 248, sat: 0.14, light: 0.8 } },
    props: ["droplets"], stage: "cube",
  },
  "hair-mask-vosstanovlenie": {
    kind: "jar", R: 0.7, H: 0.5, lidH: 0.2, body: "#7d2a47", cap: "rosegold", finish: "gloss",
    ink: "#fbe3ea", accent: "#e8b36a",
    look: { hue: 340, sat: 0.38, lift: -0.01, plinth: { hue: 345, sat: 0.2, light: 0.62 } },
    props: ["pearls"], stage: "steps",
  },
  "hair-spray-termozashita": {
    kind: "bottle", R: 0.34, H: 1.15, body: "#f7835a", cap: "white", capKind: "spray", finish: "gloss",
    ink: "#ffffff", accent: "#ffd9c8",
    look: { hue: 14, sat: 0.42, lift: 0.01, plinth: { hue: 18, sat: 0.28, light: 0.74 } },
    props: ["droplets"], stage: "cube",
  },
  "hair-oil-gladkost": {
    kind: "dropper", R: 0.34, H: 0.85, body: "#e9b24a", liquid: "#e0a23a", cap: "gold", bulb: "#3a2a14",
    ink: "#fff0cf", accent: "#ffffff",
    look: { hue: 40, sat: 0.55, lift: 0.07, plinth: { hue: 44, sat: 0.32, light: 0.76 } },
    props: ["branch", "droplets"], stage: "cylinder",
  },
  "hair-tonic-cold-blond": {
    kind: "bottle", R: 0.38, H: 1.2, body: "#8c78d6", cap: "silver", capKind: "pump", finish: "satin",
    ink: "#f3efff", accent: "#d3c9ff",
    look: { hue: 262, sat: 0.3, lift: 0.05, plinth: { hue: 260, sat: 0.1, light: 0.82 } },
    props: ["droplets"], stage: "steps",
  },

  // ----------------------------------------------------------------- makeup
  "makeup-base-vtoraya-kozha": {
    kind: "bottle", R: 0.36, H: 0.85, body: "#f1d3ba", liquid: "#e6b28a", cap: "gold", capKind: "pump", finish: "glass",
    ink: "#6b4630", accent: "#9c7350",
    look: { hue: 18, sat: 0.32, lift: 0.08, plinth: { hue: 24, sat: 0.2, light: 0.8 } },
    props: ["pearls", "droplets"], stage: "cylinder",
  },
  "mascara-obyom-247": {
    kind: "mascara", H: 1.55, body: "#241a2c", cap: "gold",
    ink: "#f2e6d0", accent: "#e6c98a",
    look: { hue: 305, sat: 0.3, plinth: { hue: 305, sat: 0.1, light: 0.52 } },
    props: ["pebbles"], stage: "cube",
  },
  "lipstick-barhatnye-guby": {
    kind: "lipstick", body: "#b4532f", cap: "gold", cap2: "gold",
    look: { hue: 14, sat: 0.4, plinth: { hue: 20, sat: 0.2, light: 0.64 } },
    props: ["pebbles"], stage: "cylinder",
  },
  "eyeshadow-palette-zakat": {
    kind: "palette", body: "#4a2530", cap: "gold", finish: "matte", flat: true,
    pans: ["#f6d7b0", "#eba35f", "#d9733c", "#b94a34", "#8a2f38", "#5a2236", "#fbe3c4", "#e08a55", "#a63f3a"],
    ink: "#f4d9a8", accent: "#e8c780",
    look: { hue: 8, sat: 0.42, plinth: { hue: 10, sat: 0.22, light: 0.66 } },
    props: [], stage: "slab", plinthH: 0.4,
  },
  "highlighter-lunniy-svet": {
    kind: "bottle", R: 0.3, H: 0.78, body: "#e9e6f7", liquid: "#e4d8f4", cap: "silver", capKind: "screw", finish: "glass",
    ink: "#5b5290", accent: "#9a90d6",
    look: { hue: 252, sat: 0.2, lift: 0.08, plinth: { hue: 250, sat: 0.08, light: 0.86 } },
    props: ["pearls", "droplets"], stage: "cylinder",
  },

  // -------------------------------------------------------------- fragrance
  "edt-utrenniy-sad": {
    kind: "flacon", W: 0.95, H: 1.2, D: 0.5, body: "#e5f0b8", liquid: "#d3e478", cap: "champagne",
    ink: "#3f4a1a", accent: "#7b8a2c",
    look: { hue: 78, sat: 0.3, lift: 0.05, plinth: { hue: 80, sat: 0.14, light: 0.82 } },
    props: ["citrus", "branch"], stage: "cylinder", turn: 0.12,
  },
  "perfume-polnochny-yantar": {
    kind: "roundPerfume", R: 0.52, H: 1.0, body: "#ffd9a0", liquid: "#c96a1e", cap: "gold", cartonBody: "#232650",
    ink: "#fff1d6", accent: "#ffd78a",
    look: { hue: 235, sat: 0.36, lift: -0.02, plinth: { hue: 40, sat: 0.3, light: 0.5 } },
    props: ["droplets"], stage: "steps",
  },
  "body-mist-vanil-kokos": {
    kind: "bottle", R: 0.34, H: 1.25, body: "#f4ead8", cap: "champagne", capKind: "spray", finish: "satin",
    ink: "#7b6240", accent: "#b79a62",
    look: { hue: 36, sat: 0.26, lift: 0.09, plinth: { hue: 38, sat: 0.18, light: 0.8 } },
    props: ["pebbles", "pearls"], stage: "cylinder",
  },
  "solid-perfume-karmanny-aromat": {
    kind: "tin", R: 0.55, H: 0.2, body: "rosegold", cap: "rosegold", ink: "#fff4ee", flat: true,
    look: { hue: 352, sat: 0.32, lift: 0.04, plinth: { hue: 350, sat: 0.18, light: 0.8 } },
    props: ["pearls", "droplets"], stage: "cylinder",
  },
  "diffuser-teploe-derevo": {
    kind: "diffuser", R: 0.5, H: 0.78, body: "#c98b4a", liquid: "#b8742f", finish: "frosted", stick: "#caa070",
    ink: "#fff0dc", accent: "#ffd9a0",
    look: { hue: 24, sat: 0.44, lift: 0.03, plinth: { hue: 28, sat: 0.3, light: 0.66 } },
    props: ["pebbles"], stage: "cylinder",
  },

  // ------------------------------------------------------------------ gifts
  "set-mini-ukhod": {
    kind: "set", cartonBody: "#f6e1e8", ink: "#8a4a62", accent: "#c98ba2",
    items: [
      { kind: "jar", R: 0.5, H: 0.46, lidH: 0.16, body: "#f7d6e0", cap: "rosegold", finish: "satin", ink: "#8a4a62", accent: "#c98ba2", height: 0.7, label: { name: "Облако", type: "Крем", volume: "30 мл" } },
      { kind: "dropper", R: 0.34, H: 0.8, body: "#e9a78a", liquid: "#e9a78a", cap: "rosegold", bulb: "#3a2a24", ink: "#fff", height: 1.0, label: { name: "Сияние", type: "Сыворотка", volume: "30 мл" } },
      { kind: "bottle", R: 0.34, H: 0.95, body: "#f3b9cb", cap: "rosegold", capKind: "disc", finish: "gloss", ink: "#fff", accent: "#fff", height: 1.0, label: { name: "Баланс", type: "Тонер", volume: "30 мл" } },
    ],
    look: { hue: 330, sat: 0.3, lift: 0.04, plinth: { hue: 330, sat: 0.14, light: 0.82 } },
    props: ["pearls", "droplets"], stage: "cylinder",
  },
  "set-spa-vecher": {
    kind: "set", cartonBody: "#e3e8d6", ink: "#4d5a35", accent: "#8a9a62",
    items: [
      { kind: "jar", R: 0.52, H: 0.5, lidH: 0.17, body: "#6d4430", cap: "copper", finish: "matte", ink: "#f6e3cf", accent: "#d9a577", height: 0.72, label: { name: "Кофейный ритуал", type: "Скраб", volume: "250 г" } },
      { kind: "jar", R: 0.52, H: 0.5, lidH: 0.17, body: "#efe1cf", cap: "champagne", finish: "satin", ink: "#7b5a3a", accent: "#b98c4e", height: 0.72, label: { name: "Шёлк", type: "Крем-масло", volume: "200 мл" } },
      { kind: "candle", R: 0.42, H: 0.5, body: "#d8dfc2", finish: "satin", ink: "#4d5a35", accent: "#8a9a62", height: 0.62, label: { name: "Спа", type: "Свеча", volume: "" } },
    ],
    look: { hue: 140, sat: 0.24, lift: 0.03, plinth: { hue: 120, sat: 0.14, light: 0.78 } },
    props: ["pebbles", "branch"], stage: "cylinder",
  },
  "set-full-color-lips": {
    kind: "set", cartonBody: "#8a2d45", ink: "#fbe3ea", accent: "#e8b36a",
    items: [
      { kind: "lipstick", body: "#a5304c", cap: "gold", cap2: "gold", height: 1.0 },
      { kind: "tube", R: 0.2, H: 0.8, body: "#c34663", cap: "gold", finish: "gloss", ink: "#fff", accent: "#fff", height: 0.85, label: { name: "Блеск", type: "", volume: "" } },
      { kind: "pencil", H: 1.0, body: "#8e2740", cap: "gold", tip: "#b83c58", height: 0.95 },
    ],
    look: { hue: 345, sat: 0.4, plinth: { hue: 345, sat: 0.2, light: 0.62 } },
    props: ["pearls"], stage: "cylinder",
  },
  "set-v-puti-travel": {
    kind: "set", cartonBody: "#d6eaee", ink: "#2d5f6a", accent: "#5aa0ad",
    items: [
      { kind: "bottle", R: 0.3, H: 0.8, body: "#7fc3d4", cap: "white", capKind: "flip", finish: "gloss", ink: "#fff", accent: "#fff", height: 0.85, label: { name: "Объём", type: "Шампунь", volume: "50 мл" } },
      { kind: "bottle", R: 0.3, H: 0.8, body: "#a9dbe6", cap: "white", capKind: "flip", finish: "gloss", ink: "#2d5f6a", accent: "#2d5f6a", height: 0.85, label: { name: "Бриз", type: "Гель", volume: "50 мл" } },
      { kind: "tube", R: 0.24, H: 0.8, body: "#e5f3f6", cap: "white", finish: "gloss", ink: "#2d5f6a", accent: "#5aa0ad", height: 0.85, label: { name: "Бархат", type: "Крем", volume: "50 мл" } },
      { kind: "jar", R: 0.4, H: 0.42, lidH: 0.14, body: "#bfe0e8", cap: "silver", finish: "satin", ink: "#2d5f6a", accent: "#5aa0ad", height: 0.55, label: { name: "Облако", type: "Крем", volume: "50 мл" } },
    ],
    look: { hue: 195, sat: 0.28, lift: 0.04, plinth: { hue: 190, sat: 0.12, light: 0.82 } },
    props: ["droplets", "pebbles"], stage: "cylinder",
  },
  "set-first-date-care": {
    kind: "set", cartonBody: "#ece4f6", ink: "#5a4690", accent: "#9a84d6",
    items: [
      { kind: "tube", R: 0.26, H: 0.95, body: "#c9b8ff", cap: "white", finish: "gloss", ink: "#3e2f78", accent: "#7e66cf", height: 1.0, label: { name: "Чистый лист", type: "Гель", volume: "" } },
      { kind: "jar", R: 0.46, H: 0.46, lidH: 0.16, body: "#eadcff", cap: "silver", finish: "satin", ink: "#5a4690", accent: "#9a84d6", height: 0.66, label: { name: "Облако", type: "Крем", volume: "" } },
      { kind: "bottle", R: 0.3, H: 0.9, body: "#b4a0e8", cap: "silver", capKind: "pump", finish: "satin", ink: "#fff", accent: "#fff", height: 1.0, label: { name: "Защита", type: "SPF", volume: "" } },
    ],
    look: { hue: 268, sat: 0.28, lift: 0.04, plinth: { hue: 265, sat: 0.12, light: 0.82 } },
    props: ["pearls", "lavender"], stage: "cylinder",
  },
};

// Category covers: a lineup of products from the category on a wide plinth.
export const categoryArt = {
  "face-care": {
    items: ["face-gel-chistiy-list", "face-cream-oblako", "face-serum-siyanie", "face-toner-balans"],
    look: { hue: 330, sat: 0.3, lift: 0.03, plinth: { hue: 330, sat: 0.14, light: 0.8 } },
    props: ["droplets", "pearls"], stage: "slab",
  },
  "body-care": {
    items: ["hand-lotion-barhat", "body-butter-shelk", "shower-gel-sea-breeze", "body-cream-tonus"],
    look: { hue: 30, sat: 0.28, lift: 0.02, plinth: { hue: 30, sat: 0.18, light: 0.74 } },
    props: ["pebbles"], stage: "slab",
  },
  hair: {
    items: ["shampoo-obyom", "hair-mask-vosstanovlenie", "hair-spray-termozashita", "hair-oil-gladkost"],
    look: { hue: 262, sat: 0.32, lift: 0.02, plinth: { hue: 262, sat: 0.14, light: 0.78 } },
    props: ["droplets"], stage: "slab",
  },
  makeup: {
    items: ["mascara-obyom-247", "lipstick-barhatnye-guby", "makeup-base-vtoraya-kozha", "highlighter-lunniy-svet"],
    look: { hue: 14, sat: 0.36, plinth: { hue: 16, sat: 0.2, light: 0.68 } },
    props: ["pearls"], stage: "slab",
  },
  fragrance: {
    items: ["body-mist-vanil-kokos", "perfume-polnochny-yantar", "edt-utrenniy-sad"],
    look: { hue: 235, sat: 0.34, lift: -0.01, plinth: { hue: 40, sat: 0.26, light: 0.56 } },
    props: ["droplets"], stage: "slab",
  },
  gifts: {
    items: [
      { slug: "set-mini-ukhod", h: 0.95 },
      { slug: "set-spa-vecher", h: 0.95 },
      { slug: "set-first-date-care", h: 0.95 },
    ],
    look: { hue: 345, sat: 0.32, lift: 0.02, plinth: { hue: 345, sat: 0.14, light: 0.8 } },
    props: ["pearls"], stage: "slab", stagger: true,
  },
};

// The banner on /shop: three plinths of different heights in front of an
// arched wall. `override` recolours a product for this picture only.
export const heroArt = {
  look: { hue: 338, sat: 0.34, lift: 0.05, plinth: { hue: 340, sat: 0.16, light: 0.82 } },
  archW: 3.5,
  archH: 4.5,
  archZ: -2.5,
  items: [
    { slug: "hand-lotion-barhat", x: -1.75, z: 0.3, plinth: { kind: "cylinder", r: 0.64, h: 0.58 }, scale: 1.0, turn: 0.32, props: ["droplets"] },
    { slug: "perfume-polnochny-yantar", x: 0, z: -0.2, plinth: { kind: "steps", r: 1.1, h: 0.95 }, scale: 1.1, turn: 0.1, props: ["pearls"] },
    { slug: "hair-mask-vosstanovlenie", x: 1.8, z: 0.3, plinth: { kind: "cylinder", r: 0.85, h: 0.42 }, scale: 1.0, turn: -0.3, props: ["droplets", "pearls"] },
  ],
  props: ["branch"],
};
