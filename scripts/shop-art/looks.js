// A "look" is the whole colour mood of one picture, derived from a single hue
// so every product gets its own colour yet the catalogue keeps one structure:
// dark top, mid-tone wall, lighter plinth, bright pool of light.
//
//   hue    0–360, the colour of the wall
//   sat    0–1,   how colourful (0.2 = dusty, 0.5 = rich)
//   lift   -0.1…0.15, lightness shift (airy products get a positive lift)
//   plinth the plinth colour: { hue, sat, light } — by default a pale tint of
//          the wall, but a contrasting plinth makes the product pop
const hsl = (h, s, l) => `hsl(${(((h % 360) + 360) % 360).toFixed(1)}, ${Math.round(Math.min(1, Math.max(0, s)) * 100)}%, ${Math.round(Math.min(1, Math.max(0, l)) * 100)}%)`;

export function makeLook({ hue = 330, sat = 0.3, lift = 0, plinth = {}, glowHue, tilt = 0 } = {}) {
  const ph = plinth.hue ?? hue;
  return {
    backTop: hsl(hue, sat * 0.8, 0.075 + lift * 0.35),
    backMid: hsl(hue + tilt, sat, 0.34 + lift),
    backFloor: hsl(hue, sat * 0.8, 0.19 + lift * 0.6),
    floor: hsl(hue, sat * 0.62, 0.22 + lift * 0.5),
    glow: hsl(glowHue ?? hue + 8, Math.min(1, sat * 1.25), 0.8),
    plinth: hsl(ph, plinth.sat ?? Math.min(0.4, sat * 0.8), plinth.light ?? 0.7),
    arch: hsl(hue, sat * 0.55, 0.46 + lift),
    rim: hsl(hue + 16, 0.9, 0.8),
    gobo: hsl(hue + 12, 0.6, 0.92),
    stone: hsl(ph, Math.min(0.3, sat * 0.6), 0.66),
  };
}
