import { clipChroma, contrast, luminance, oklchToHex, type Oklch } from "./color.js";

/** WCAG AA for body text. */
export const CONTRAST_MIN = 4.5;
/** What the solver aims for, leaving headroom over {@link CONTRAST_MIN} for hex rounding. */
export const CONTRAST_TARGET = 4.6;

export const WHITE = "#FFFFFF";
export const BLACK = "#000000";

/** Black text when relative luminance Y ≥ 0.179 (the black/white crossover), else white. */
export function onColor(background: string): typeof WHITE | typeof BLACK {
  return luminance(background) >= 0.179 ? BLACK : WHITE;
}

const L_STEP = 0.001;

/**
 * Moves one stop away from `text` in OKLCH lightness — darker under white text, lighter under
 * black — until it reaches `target`. Hue stays fixed; chroma is clipped to sRGB.
 */
export function solveStop(stop: Oklch, text: string, target = CONTRAST_TARGET): Oklch {
  const start = clipChroma(stop);
  const passes = (l: number) => contrast(oklchToHex({ ...start, l }), text) >= target;
  if (passes(start.l)) return start;
  const darker = text === WHITE;
  let ok = darker ? 0 : 1;
  let bad = start.l;
  for (let i = 0; i < 30; i++) {
    const mid = (ok + bad) / 2;
    if (passes(mid)) ok = mid;
    else bad = mid;
  }
  // Hex rounding makes contrast slightly non-monotonic in L; walk on until the rounded color passes.
  while (!passes(ok) && ok > 0 && ok < 1) ok += darker ? -L_STEP : L_STEP;
  return clipChroma({ ...start, l: ok });
}

/**
 * Solves gradient stops ordered top → bottom by rising lightness so `text` keeps `target`
 * contrast on each. Stop order (by lightness) is preserved: a stop is never pushed past its
 * neighbor, only further away from the text color, which can only raise its contrast.
 */
export function solveStops(stops: readonly Oklch[], text: string, target = CONTRAST_TARGET): Oklch[] {
  const solved = stops.map((stop) => solveStop(stop, text, target));
  if (text === WHITE) {
    for (let i = solved.length - 2; i >= 0; i--) {
      const cur = solved[i] as Oklch;
      const next = solved[i + 1] as Oklch;
      if (cur.l > next.l) solved[i] = clipChroma({ ...cur, l: next.l });
    }
  } else {
    for (let i = 1; i < solved.length; i++) {
      const cur = solved[i] as Oklch;
      const prev = solved[i - 1] as Oklch;
      if (cur.l < prev.l) solved[i] = clipChroma({ ...cur, l: prev.l });
    }
  }
  return solved;
}
