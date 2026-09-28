import type { ShopCategorySlug, ShopProduct } from "@/content/shop";

// Own geometric packaging silhouettes, not product photos: there are no real
// products behind these listings, and stock photos of real cosmetics would
// imply a brand that doesn't exist. One shape family per category; colour
// comes from getProductPalette() below, applied through --c1/--c2 the same
// way src/components/project-cover.tsx paints its illustrations.

const svgProps = {
  viewBox: "0 0 160 160",
  width: 160,
  height: 160,
  fill: "none",
} as const;

function Gradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" className="shop-visual-stop1" />
        <stop offset="100%" className="shop-visual-stop2" />
      </linearGradient>
    </defs>
  );
}

// Уход за лицом: баночка с крышкой.
function JarShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <rect className="shop-visual-cap" x="50" y="34" width="60" height="16" rx="6" />
      <rect className="shop-visual-body" x="42" y="50" width="76" height="70" rx="18" fill={`url(#${gradId})`} />
      <ellipse className="shop-visual-highlight" cx="63" cy="72" rx="9" ry="20" />
      <path className="shop-visual-line" d="M42 86h76" />
    </svg>
  );
}

// Уход за телом: флакон с помпой.
function PumpBottleShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <rect className="shop-visual-cap" x="66" y="26" width="14" height="16" rx="3" />
      <path className="shop-visual-line" d="M80 33h20M96 33v-8" strokeLinecap="round" />
      <rect className="shop-visual-body" x="46" y="42" width="68" height="82" rx="22" fill={`url(#${gradId})`} />
      <ellipse className="shop-visual-highlight" cx="65" cy="68" rx="8" ry="24" />
    </svg>
  );
}

// Волосы: высокий флакон с откидной крышкой.
function TallBottleShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <path className="shop-visual-cap" d="M58 26h30l4 14H54Z" />
      <rect className="shop-visual-body" x="44" y="40" width="72" height="86" rx="14" fill={`url(#${gradId})`} />
      <path className="shop-visual-line" d="M44 62h72" />
      <ellipse className="shop-visual-highlight" cx="62" cy="94" rx="8" ry="26" />
    </svg>
  );
}

// Макияж: круглый компакт с зеркалом.
function CompactShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <circle className="shop-visual-body" cx="80" cy="86" r="46" fill={`url(#${gradId})`} />
      <path className="shop-visual-line" d="M35 86a45 45 0 0 1 90 0" />
      <circle className="shop-visual-highlight" cx="62" cy="70" r="10" />
      <rect className="shop-visual-cap" x="70" y="34" width="20" height="8" rx="4" />
    </svg>
  );
}

// Парфюмерия: флакон с распылителем.
function PerfumeBottleShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <rect className="shop-visual-cap" x="68" y="20" width="24" height="22" rx="5" />
      <path
        className="shop-visual-body"
        d="M56 44h48l10 26v40a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14V70Z"
        fill={`url(#${gradId})`}
      />
      <path className="shop-visual-line" d="M56 44h48" />
      <ellipse className="shop-visual-highlight" cx="68" cy="86" rx="7" ry="22" />
    </svg>
  );
}

// Наборы: подарочная коробка с лентой.
function GiftBoxShape({ gradId }: { gradId: string }) {
  return (
    <svg {...svgProps} className="shop-visual-art">
      <Gradient id={gradId} />
      <rect className="shop-visual-body" x="36" y="58" width="88" height="62" rx="10" fill={`url(#${gradId})`} />
      <rect className="shop-visual-cap" x="74" y="58" width="12" height="62" />
      <rect className="shop-visual-cap" x="36" y="82" width="88" height="12" />
      <path className="shop-visual-cap" d="M64 46q16-14 32 0q-16 10-16 12q0-2-16-12Z" />
    </svg>
  );
}

const shapesByCategory: Record<ShopCategorySlug, (p: { gradId: string }) => React.JSX.Element> = {
  "face-care": JarShape,
  "body-care": PumpBottleShape,
  hair: TallBottleShape,
  makeup: CompactShape,
  fragrance: PerfumeBottleShape,
  gifts: GiftBoxShape,
};

// Curated duotone pairs, tuned to sit on the site's dark surfaces (see
// .shop-visual in globals.css). getProductPalette() below picks one of these
// per product — the picking rule is the human contribution, not the palette.
const PALETTES: { c1: string; c2: string }[] = [
  { c1: "#f4a9c0", c2: "#f2d9c4" }, // розовый / кремовый
  { c1: "#c9a7f0", c2: "#f4c9e6" }, // лавандовый / розовый
  { c1: "#f2c14e", c2: "#f28fa3" }, // золотой / коралловый
  { c1: "#8fd9c4", c2: "#cdeccb" }, // мятный / светло-зелёный
  { c1: "#f0a37f", c2: "#f7d488" }, // терракотовый / песочный
  { c1: "#9ec9f2", c2: "#c9def7" }, // голубой / светло-голубой
  { c1: "#e7a6d9", c2: "#f6cfe6" }, // орхидея / бледно-розовый
  { c1: "#d4b483", c2: "#efe0c2" }, // бежевый / карамельный
  { c1: "#f4949a", c2: "#f9c9cc" }, // коралловый / пудровый
  { c1: "#a8c9a0", c2: "#e3ecd6" }, // шалфей / светло-оливковый
];

// TODO(human): getProductPalette
// Decide which of the PALETTES pairs each product gets. Right now every card
// gets PALETTES[0], so the whole catalog looks like one flat rose colour —
// technically correct, visually boring. Pick a rule that spreads the 10
// palettes across 30 products in a way you're happy with: could be a hash of
// product.slug, could favour a palette per category, could cycle by index —
// your call. Just keep it a pure function of `product` (no Math.random: the
// server-rendered card and the client have to agree on the same colour).
function getProductPalette(product: ShopProduct): { c1: string; c2: string } {
  return PALETTES[0];
}

export default function ShopProductVisual({ product }: { product: ShopProduct }) {
  const Shape = shapesByCategory[product.category];
  const { c1, c2 } = getProductPalette(product);
  const gradId = `shop-grad-${product.slug}`;
  return (
    <div
      className="shop-visual"
      style={{ "--c1": c1, "--c2": c2 } as React.CSSProperties}
      aria-hidden="true"
    >
      <Shape gradId={gradId} />
    </div>
  );
}
