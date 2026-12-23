import { describe, expect, it } from "vitest";
import {
  LIGHTNESS,
  STATUS_SEEDS,
  THEMES,
  contrast,
  emitCss,
  generateNeutral,
  generatePalette,
  hexToOklch,
  hexToRgb,
  inGamut,
  type Theme,
} from "../src/index.js";

/** Samples Violet (default), Orchid (light base) and Orange, then edge cases: pure blue, yellow, grays, black. */
const BASES = ["#6B49E9", "#C8A2C8", "#F97316", "#0000FF", "#FFFF00", "#808080", "#767676", "#000000"] as const;
const NAME = "sample";

function declarations(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`No block for ${selector}`);
  const body = css.slice(start + selector.length + 2, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--vds-([\w-]+): ([^;]+);/g)].map((m) => [m[1], m[2]]));
}

const hexes = (value: string | undefined) => value?.match(/#[0-9A-F]{6}\b/g) ?? [];

/** Every block that carries this primary's roles for `theme`. */
function blocksFor(css: string, theme: Theme): Record<string, string>[] {
  const scoped = `[data-primary="${NAME}"]`;
  return theme === "dark"
    ? [declarations(css, ':root, [data-theme="dark"]'), declarations(css, `:root${scoped}, [data-theme="dark"]${scoped}`)]
    : [
        declarations(css, '[data-theme="light"]'),
        declarations(css, "  :root:not([data-theme])"),
        declarations(css, `[data-theme="light"]${scoped}`),
        declarations(css, `  :root:not([data-theme])${scoped}`),
      ];
}

describe.each(BASES)("primary %s", (base) => {
  const css = emitCss({ primaries: { [NAME]: base } });

  it("is deterministic: same input, byte-identical CSS and palette", () => {
    expect(emitCss({ primaries: { [NAME]: base } })).toBe(css);
    expect(generatePalette(base)).toEqual(generatePalette(base));
  });

  describe.each(THEMES)("%s theme", (theme) => {
    const { steps } = generatePalette(base)[theme];
    const neutral = generateNeutral()[theme];
    const blocks = blocksFor(css, theme);

    it("keeps every scale step in the sRGB gamut, emitted without clamping", () => {
      for (const step of [...steps, ...neutral]) {
        expect(inGamut(step.oklch)).toBe(true);
        const emitted = hexToOklch(step.hex);
        expect(Math.abs(emitted.l - step.oklch.l)).toBeLessThan(0.01);
        expect(Math.abs(emitted.c - step.oklch.c)).toBeLessThan(0.01);
      }
    });

    it("has strictly monotonic lightness across the 12 steps", () => {
      for (const scale of [steps, neutral]) {
        const ls = scale.map((s) => hexToOklch(s.hex).l);
        expect(ls).toHaveLength(12);
        for (let i = 1; i < ls.length; i++) {
          const [prev, cur] = [ls[i - 1] as number, ls[i] as number];
          if (theme === "dark") expect(cur, `step ${i + 1}`).toBeGreaterThan(prev);
          else expect(cur, `step ${i + 1}`).toBeLessThan(prev);
        }
      }
    });

    it("keeps on-primary at least 4.5:1 on every rest, hover and active gradient stop", () => {
      for (const roles of blocks) {
        const on = roles["on-primary"] as string;
        const stops = ["gradient-primary", "gradient-primary-hover", "gradient-primary-active"].flatMap((r) =>
          hexes(roles[r]),
        );
        expect(stops).toHaveLength(9);
        for (const stop of stops) expect(contrast(on, stop), `${on} on ${stop}`).toBeGreaterThanOrEqual(4.5);
      }
    });

    it("emits --vds-brand equal to the input in every block", () => {
      for (const roles of blocks) expect(roles.brand).toBe(base);
    });

    it("keeps text and muted text at least 4.5:1 on every stop of the page gradient", () => {
      for (const roles of blocks) {
        const stops = hexes(roles["gradient-page"]);
        expect(stops.length).toBeGreaterThanOrEqual(3);
        for (const stop of [...stops, roles.bg as string]) {
          expect(contrast(roles.text as string, stop), `text on ${stop}`).toBeGreaterThanOrEqual(4.5);
          expect(contrast(roles.muted as string, stop), `muted on ${stop}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it("keeps the gradient in the base's hue family", () => {
      const seed = hexToOklch(base);
      if (seed.c < 0.03) return;
      for (const stop of hexes(blocks[0]?.["gradient-primary"])) {
        const turn = Math.abs(((hexToOklch(stop).h - seed.h + 540) % 360) - 180);
        expect(turn, stop).toBeLessThanOrEqual(6);
      }
    });
  });
});

describe("step 9 pinning", () => {
  it.each(["#6B49E9", "#0000FF"])("uses %s itself as --vds-primary when it fits the table", (base) => {
    const css = emitCss({ primaries: { [NAME]: base } });
    for (const theme of THEMES) for (const roles of blocksFor(css, theme)) expect(roles.primary).toBe(base);
  });

  it("does not pin a light base like #C8A2C8; step 9 follows the lightness table", () => {
    for (const theme of THEMES) {
      const { steps, pinned } = generatePalette("#C8A2C8")[theme];
      expect(pinned).toBe(false);
      expect(steps[8]?.oklch.l).toBeCloseTo(LIGHTNESS[theme][8] as number, 6);
    }
  });
});

describe("Violet reference from docs/design/mockup-a.html", () => {
  it("matches the restyled stops #5E42E2 → #6B49E9 → #8058EE within one byte per channel", () => {
    const roles = declarations(emitCss(), ':root, [data-theme="dark"]');
    const stops = hexes(roles["gradient-primary"]);
    ["#5E42E2", "#6B49E9", "#8058EE"].forEach((ref, i) => {
      const [a, b] = [hexToRgb(stops[i] as string), hexToRgb(ref)];
      const diff = Math.max(Math.abs(a.r - b.r), Math.abs(a.g - b.g), Math.abs(a.b - b.b)) * 255;
      expect(diff, `${stops[i]} vs ${ref}`).toBeLessThanOrEqual(1.01);
    });
  });
});

describe.each(THEMES)("status intents, %s theme", (theme) => {
  const roles = declarations(emitCss(), theme === "dark" ? ':root, [data-theme="dark"]' : '[data-theme="light"]');
  it.each(Object.keys(STATUS_SEEDS))("%s on-color keeps 4.5:1 on every gradient stop", (intent) => {
    const on = roles[`on-${intent}`] as string;
    const stops = ["", "-hover", "-active"].flatMap((s) => hexes(roles[`gradient-${intent}${s}`]));
    expect(stops).toHaveLength(9);
    for (const stop of stops) expect(contrast(on, stop), `${on} on ${stop}`).toBeGreaterThanOrEqual(4.5);
  });
});
