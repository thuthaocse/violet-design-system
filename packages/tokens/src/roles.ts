import { hexToOklch, mix, normalizeHex, oklchToHex, withAlpha } from "./color.js";
import { onColor } from "./contrast-solver.js";
import { generateNeutral, generatePalette, type Step, type Theme } from "./generate-palette.js";
import { STATE_SHIFT, shift, solvedStops, threeStopGradient, twoStopGradient } from "./gradients.js";

/** Custom-property name (without `--vds-`) → CSS value, in emit order. */
export type Roles = Record<string, string>;

/** Fixed seeds for status intents; they go through the same generator as `primary`. */
export const STATUS_SEEDS = {
  info: "#0D74CE",
  success: "#18794E",
  warning: "#FFC53D",
  danger: "#CD2B31",
} as const;

export type Intent = "primary" | keyof typeof STATUS_SEEDS;

const hexAt = (steps: Step[], n: number) => (steps[n - 1] as Step).hex;

/**
 * Solid, hover/active, on-color, three-stop gradients, shadows, subtle surfaces, border and text
 * for one intent in one theme. Hover and active move away from the on-color text.
 */
export function intentRoles(intent: Intent, base: string, theme: Theme): Roles {
  const { steps } = generatePalette(base)[theme];
  const solid = steps[8] as Step;
  const on = onColor(solid.hex);
  const away = on === "#FFFFFF" ? -1 : 1;
  const hoverSolid = shift(solid.oklch, away * STATE_SHIFT.hover);
  const activeSolid = shift(solid.oklch, away * STATE_SHIFT.active);
  const rest = solvedStops(solid.oklch, solid.hex, on);
  const hover = solvedStops(hoverSolid, oklchToHex(hoverSolid), on);
  const active = solvedStops(activeSolid, oklchToHex(activeSolid), on);
  const restOklch = hexToOklch(rest[1]);
  const highlight = oklchToHex(shift(restOklch, 0.16));
  const glow = oklchToHex(shift(restOklch, -0.04));
  const [glowAlpha, glowHoverAlpha, blur, blurHover] = theme === "dark" ? [0.8, 0.95, 20, 28] : [0.5, 0.6, 18, 24];
  const subtle = hexAt(steps, 3);
  const subtleHover = hexAt(steps, 4);
  const subtleEnd = (hex: string) => oklchToHex(shift(hexToOklch(hex), theme === "dark" ? 0.03 : -0.015, 4.5));
  return {
    [intent]: rest[1],
    [`${intent}-hover`]: hover[1],
    [`${intent}-active`]: active[1],
    [`on-${intent}`]: on,
    [`${intent}-stop-1`]: rest[0],
    [`${intent}-stop-3`]: rest[2],
    [`gradient-${intent}`]: threeStopGradient(rest),
    [`gradient-${intent}-hover`]: threeStopGradient(hover),
    [`gradient-${intent}-active`]: threeStopGradient(active),
    [`shadow-${intent}`]: `inset 0 1px 0 ${withAlpha(highlight, 0.6)}, 0 6px ${blur}px -6px ${withAlpha(glow, glowAlpha)}`,
    [`shadow-${intent}-hover`]: `inset 0 1px 0 ${withAlpha(highlight, 0.6)}, 0 6px ${blurHover}px -6px ${withAlpha(glow, glowHoverAlpha)}`,
    [`${intent}-subtle-bg`]: subtle,
    [`${intent}-subtle-hover`]: subtleHover,
    [`gradient-${intent}-subtle`]: twoStopGradient(subtle, subtleEnd(subtle)),
    [`gradient-${intent}-subtle-hover`]: twoStopGradient(subtleHover, subtleEnd(subtleHover)),
    [`${intent}-border`]: hexAt(steps, 8),
    [`${intent}-text`]: hexAt(steps, 11),
  };
}

/**
 * Every role derived from the primary color in one theme: `brand`, the primary intent, focus and
 * selection, warm-gray app surfaces, their gradients (tinted with the primary), shadows, and the
 * raw `p-1…12` / `n-1…12` scales. `brand` is the input color unchanged — never put text on it.
 */
export function primaryRoles(input: string, theme: Theme): Roles {
  const brand = normalizeHex(input);
  const { steps } = generatePalette(brand)[theme];
  const n = generateNeutral()[theme];
  const intent = intentRoles("primary", brand, theme);
  const primary = intent.primary as string;
  const dark = theme === "dark";
  const tint = (hex: string, amount: number) => mix(hex, primary, amount);
  // Dark: the page is #262624 (n-2); the rail sits one step darker (n-1, #1F1E1D).
  const bg = dark ? hexAt(n, 2) : hexAt(n, 1);
  const rail = dark ? hexAt(n, 1) : hexAt(n, 2);
  const surface = oklchToHex(shift(hexToOklch(bg), dark ? 0.016 : 0.012));
  const [s2, s3, s4] = [hexAt(n, 3), hexAt(n, 4), hexAt(n, 5)];
  const code = hexAt(n, 3);
  const inverse = hexAt(n, 12);
  const onInverse = dark ? oklchToHex(shift(hexToOklch(bg), -0.08)) : hexAt(n, 1);
  const shadowInk = oklchToHex(shift(hexToOklch(bg), dark ? -0.1 : -0.75));
  const focus = dark ? hexAt(steps, 11) : primary;
  const selected = tint(s3, dark ? 0.1 : 0.08);
  const scales: Roles = {};
  steps.forEach((step, i) => (scales[`p-${i + 1}`] = step.hex));
  n.forEach((step, i) => (scales[`n-${i + 1}`] = step.hex));
  return {
    brand,
    ...intent,
    focus,
    "focus-halo": withAlpha(focus, dark ? 0.28 : 0.24),
    "selected-bg": selected,
    "gradient-selected": twoStopGradient(selected, tint(s2, 0.05)),
    "selected-border": focus,
    bg,
    rail,
    surface,
    "surface-2": s2,
    "surface-3": s3,
    "surface-4": s4,
    field: surface,
    text: hexAt(n, 12),
    muted: hexAt(n, 11),
    line: hexAt(n, 6),
    "line-strong": hexAt(n, 9),
    code,
    // A glow of the primary at the top of the page that fades into the warm gray; the solid
    // fallback stays the reference gray, and text keeps 4.5:1 on every stop (tested).
    "gradient-page": `radial-gradient(130% 80% at 50% 0%, ${tint(bg, dark ? 0.2 : 0.12)}, ${tint(bg, dark ? 0.07 : 0.05)} 45%, ${bg} 80%)`,
    "gradient-rail": twoStopGradient(tint(rail, 0.08), rail),
    "gradient-surface": twoStopGradient(tint(surface, 0.06), surface, 180, "70%"),
    "gradient-button": twoStopGradient(tint(s2, 0.06), s2),
    "gradient-button-hover": twoStopGradient(tint(s3, 0.08), s3),
    "gradient-button-active": twoStopGradient(tint(s4, 0.1), s4),
    "gradient-field": twoStopGradient(tint(surface, 0.06), surface),
    "gradient-code": twoStopGradient(tint(code, 0.06), code),
    inverse,
    "gradient-inverse": twoStopGradient(inverse, oklchToHex(shift(hexToOklch(inverse), dark ? -0.04 : 0.04))),
    "on-inverse": onInverse,
    backdrop: withAlpha(shadowInk, dark ? 0.72 : 0.5),
    "shadow-1": `0 1px 2px ${withAlpha(shadowInk, dark ? 0.5 : 0.08)}`,
    "shadow-2": `0 12px 32px ${withAlpha(shadowInk, dark ? 0.6 : 0.16)}, 0 2px 6px ${withAlpha(shadowInk, dark ? 0.4 : 0.08)}`,
    "shadow-inset": `inset 0 1px 0 ${withAlpha("#FFFFFF", dark ? 0.05 : 0.7)}`,
    ...scales,
  };
}

/** Status intents for one theme. They do not depend on the primary color. */
export function statusRoles(theme: Theme): Roles {
  return Object.assign(
    {},
    ...Object.entries(STATUS_SEEDS).map(([intent, seed]) => intentRoles(intent as Intent, seed, theme)),
  ) as Roles;
}
