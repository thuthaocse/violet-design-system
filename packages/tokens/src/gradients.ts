import { clipChroma, oklchToHex, type Oklch } from "./color.js";
import { solveStops } from "./contrast-solver.js";

/**
 * Three-stop sweep around a solid color, measured from the approved mockup (Violet
 * `#5E42E2 → #6B49E9 → #865FF5`, Blue `#0043B2 → #0000FF → #3243FF`): the top stop is slightly
 * darker and turned back in hue, the bottom stop lighter, a touch less chromatic and turned
 * forward. The hue turn stays within a few degrees so the base's hue family holds (violet never
 * drifts to pink).
 */
export const SWEEP = {
  top: { l: -0.027, h: -3, c: 1 },
  bottom: { l: 0.065, h: 4.5, c: 0.94 },
  /** The solid sits at this position; top and bottom stops sit at 0% and 100%. */
  middleAt: "45%",
} as const;

/** Hover/active shift of the solid, away from the on-color text. */
export const STATE_SHIFT = { hover: 0.035, active: 0.07 } as const;

/** Shifts lightness by `dl`, turns hue by `dh` degrees, scales chroma by `kc`; gamut-clipped. */
export function shift(color: Oklch, dl: number, dh = 0, kc = 1): Oklch {
  return clipChroma({ l: color.l + dl, c: color.c * kc, h: (color.h + dh + 360) % 360 });
}

/** Raw (unsolved) top/solid/bottom stops for a solid color. */
export function sweepStops(solid: Oklch): [Oklch, Oklch, Oklch] {
  const { top, bottom } = SWEEP;
  return [shift(solid, top.l, top.h, top.c), clipChroma(solid), shift(solid, bottom.l, bottom.h, bottom.c)];
}

/**
 * Contrast-solved stops for a solid color under `text`. When the solid itself already passes,
 * `solidHex` is kept byte-for-byte so a pinned base color is not perturbed by a round trip.
 */
export function solvedStops(solid: Oklch, solidHex: string, text: string): [string, string, string] {
  const raw = sweepStops(solid);
  const [top, middle, bottom] = solveStops(raw, text);
  const middleHex = middle?.l === raw[1].l ? solidHex : oklchToHex(middle as Oklch);
  return [oklchToHex(top as Oklch), middleHex, oklchToHex(bottom as Oklch)];
}

/** `linear-gradient(180deg, top, solid 45%, bottom)`. */
export function threeStopGradient([top, middle, bottom]: readonly [string, string, string]): string {
  return `linear-gradient(180deg, ${top}, ${middle} ${SWEEP.middleAt}, ${bottom})`;
}

/** Two-stop gradient for neutral and subtle surfaces. */
export function twoStopGradient(from: string, to: string, angle = 180, toAt = ""): string {
  return `linear-gradient(${angle}deg, ${from}, ${to}${toAt ? ` ${toAt}` : ""})`;
}
