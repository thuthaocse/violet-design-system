/** sRGB channels in 0–1. */
export interface Rgb {
  r: number;
  g: number;
  b: number;
}

/** OKLCH: lightness 0–1, chroma ≥ 0, hue in degrees 0–360. */
export interface Oklch {
  l: number;
  c: number;
  h: number;
}

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Accepts `#rgb` or `#rrggbb` (the `#` is optional). Returns uppercase `#RRGGBB`. */
export function normalizeHex(input: string): string {
  const match = HEX_RE.exec(input.trim());
  if (!match?.[1]) throw new TypeError(`Expected a hex color like #6B49E9, got "${input}"`);
  const digits = match[1].length === 3 ? [...match[1]].map((d) => d + d).join("") : match[1];
  return `#${digits.toUpperCase()}`;
}

export function hexToRgb(hex: string): Rgb {
  const n = Number.parseInt(normalizeHex(hex).slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

/** Clamps to 0–1 and rounds each channel; returns uppercase `#RRGGBB`. */
export function rgbToHex({ r, g, b }: Rgb): string {
  const byte = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255);
  return `#${((1 << 24) | (byte(r) << 16) | (byte(g) << 8) | byte(b)).toString(16).slice(1).toUpperCase()}`;
}

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const fromLinear = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.sign(v) * Math.abs(v) ** (1 / 2.4) - 0.055);

export function rgbToOklch({ r, g, b }: Rgb): Oklch {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(A, B);
  const h = c < 1e-7 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return { l: L, c, h };
}

/** Converts without clamping, so out-of-gamut colors return channels outside 0–1. */
export function oklchToRgb({ l: L, c, h }: Oklch): Rgb {
  const rad = (h * Math.PI) / 180;
  const A = c * Math.cos(rad);
  const B = c * Math.sin(rad);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return {
    r: fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  };
}

export const hexToOklch = (hex: string): Oklch => rgbToOklch(hexToRgb(hex));

/** Tolerance for the 10-digit conversion matrices; sRGB hex colors themselves round-trip within it. */
const GAMUT_EPS = 1e-4;

export function inGamut(color: Oklch): boolean {
  const { r, g, b } = oklchToRgb(color);
  return [r, g, b].every((v) => v >= -GAMUT_EPS && v <= 1 + GAMUT_EPS);
}

/** Keeps L and h; lowers chroma (binary search) until the color fits sRGB. */
export function clipChroma(color: Oklch): Oklch {
  const l = Math.min(1, Math.max(0, color.l));
  const target = { l, c: Math.max(0, color.c), h: color.h };
  if (inGamut(target)) return target;
  let lo = 0;
  let hi = target.c;
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut({ l, c: mid, h: color.h })) lo = mid;
    else hi = mid;
  }
  return { l, c: lo, h: color.h };
}

/** Gamut-clips, then rounds to hex. */
export const oklchToHex = (color: Oklch): string => rgbToHex(oklchToRgb(clipChroma(color)));

/** WCAG 2 relative luminance. */
export function luminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/** WCAG 2 contrast ratio, 1–21. */
export function contrast(a: string, b: string): number {
  const ya = luminance(a);
  const yb = luminance(b);
  return (Math.max(ya, yb) + 0.05) / (Math.min(ya, yb) + 0.05);
}

/** `#RRGGBBAA` with the alpha rounded to a byte. */
export function withAlpha(hex: string, alpha: number): string {
  const a = Math.round(Math.min(1, Math.max(0, alpha)) * 255);
  return `${normalizeHex(hex)}${a.toString(16).padStart(2, "0").toUpperCase()}`;
}

/** Mixes `amount` (0–1) of `b` into `a` in OKLab, gamut-clipped. */
export function mix(a: string, b: string, amount: number): string {
  const [l1, a1, b1] = toLab(hexToOklch(a));
  const [l2, a2, b2] = toLab(hexToOklch(b));
  const A = a1 + (a2 - a1) * amount;
  const B = b1 + (b2 - b1) * amount;
  const c = Math.hypot(A, B);
  const h = c < 1e-7 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return oklchToHex({ l: l1 + (l2 - l1) * amount, c, h });
}

function toLab({ l, c, h }: Oklch): [number, number, number] {
  const rad = (h * Math.PI) / 180;
  return [l, c * Math.cos(rad), c * Math.sin(rad)];
}
