import { clipChroma, contrast, hexToOklch, normalizeHex, oklchToHex, type Oklch } from "./color.js";
import { CONTRAST_TARGET, onColor } from "./contrast-solver.js";

export const THEMES = ["dark", "light"] as const;
export type Theme = (typeof THEMES)[number];

export interface Step {
  /** Gamut-clipped OKLCH value. */
  oklch: Oklch;
  /** Uppercase `#RRGGBB`. */
  hex: string;
}

export interface Scale {
  /** 12 steps: 1–2 app bg, 3–5 component bg, 6–8 borders, 9–10 solid, 11–12 text. */
  steps: Step[];
  /** True when step 9 is the base color unchanged. */
  pinned: boolean;
}

export interface Palette {
  /** The input color, normalized to uppercase `#RRGGBB`. */
  base: string;
  dark: Scale;
  light: Scale;
}

/**
 * Per-theme OKLCH lightness for steps 1–12. Dark rises, light falls, so every scale is monotonic.
 * Step 9 is replaced by the base color when the base sits strictly between steps 8 and 10.
 */
export const LIGHTNESS: Record<Theme, readonly number[]> = {
  dark: [0.17, 0.2, 0.24, 0.28, 0.32, 0.36, 0.4, 0.44, 0.6, 0.7, 0.82, 0.94],
  light: [0.99, 0.975, 0.95, 0.92, 0.89, 0.85, 0.8, 0.73, 0.56, 0.44, 0.41, 0.26],
};

/** Share of the base chroma per step; peaks at step 9, then gamut-clipped. */
const CHROMA: Record<Theme, readonly number[]> = {
  dark: [0.1, 0.14, 0.21, 0.3, 0.38, 0.46, 0.6, 0.8, 1, 0.95, 0.46, 0.13],
  light: [0.02, 0.05, 0.11, 0.18, 0.25, 0.34, 0.46, 0.65, 1, 0.95, 0.9, 0.6],
};

/** Neutral lightness per step (warm-gray reference from the mockup, made strictly monotonic). */
const NEUTRAL_LIGHTNESS: Record<Theme, readonly number[]> = {
  dark: [0.234, 0.268, 0.3, 0.332, 0.363, 0.39, 0.43, 0.499, 0.599, 0.639, 0.779, 0.96],
  light: [0.984, 0.969, 0.951, 0.924, 0.899, 0.881, 0.819, 0.74, 0.599, 0.551, 0.481, 0.238],
};

/** Neutral chroma: a faint tint of the base hue, zero for gray bases. */
const NEUTRAL_TINT = { max: 0.006, share: 0.05 };

function toStep(color: Oklch): Step {
  const oklch = clipChroma(color);
  return { oklch, hex: oklchToHex(oklch) };
}

function scaleFor(base: string, theme: Theme): Scale {
  const seed = hexToOklch(base);
  const lightness = LIGHTNESS[theme];
  const chroma = CHROMA[theme];
  const steps = lightness.map((l, i) => toStep({ l, c: seed.c * (chroma[i] ?? 1), h: seed.h }));
  const below = lightness[7] ?? 0;
  const above = lightness[9] ?? 0;
  const between = theme === "dark" ? seed.l > below && seed.l < above : seed.l < below && seed.l > above;
  const pinned = between && contrast(base, onColor(base)) >= CONTRAST_TARGET;
  if (pinned) steps[8] = { oklch: seed, hex: base };
  return { steps, pinned };
}

/** 12-step OKLCH scale per theme from one base color. Pure and deterministic. */
export function generatePalette(input: string): Palette {
  const base = normalizeHex(input);
  return { base, dark: scaleFor(base, "dark"), light: scaleFor(base, "light") };
}

/** 12-step neutral scale per theme: gray tinted with the base hue. */
export function generateNeutral(input: string): Record<Theme, Step[]> {
  const seed = hexToOklch(normalizeHex(input));
  const c = Math.min(NEUTRAL_TINT.max, seed.c * NEUTRAL_TINT.share);
  const build = (theme: Theme) => NEUTRAL_LIGHTNESS[theme].map((l) => toStep({ l, c, h: seed.h }));
  return { dark: build("dark"), light: build("light") };
}
