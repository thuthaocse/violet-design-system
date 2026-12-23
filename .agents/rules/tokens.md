# Rule: tokens

- `createTheme({ primary })` is a pure, deterministic function. Same input → byte-identical CSS.
- Palette math runs in OKLCH: 12 steps per theme (1–2 app bg, 3–5 component bg, 6–8 borders,
  9–10 solid, 11–12 text). Hue fixed, chroma peaks at step 9, chroma clipped to sRGB gamut.
- `--lds-brand` is always the input color unchanged. `--lds-primary` (step 9) equals the input only
  when it passes contrast and monotonic lightness; otherwise the solver moves it.
- `on-primary` = black if relative luminance Y ≥ 0.179, else white. The solver moves any gradient
  stop under 4.6:1 away from the text color in L, keeping hue and stop order.
- Changing only `primary` must change only primary-derived variables.
- Neutrals are a fixed warm gray, the same for every primary; gradients add the primary tint.
  Dark reference (Lilac app): bg `#262624`, rail `#1F1E1D`, surface-2 `#2F2E2C`, line `#3A3936`;
  selected border ≈ `#B79CF0`.
- Status colors come from fixed seeds through the same generator: info `#0D74CE`, success
  `#18794E`, warning `#FFC53D`, danger `#CD2B31`.
- New role or gradient names follow `docs/tokens.md`; add them there in the same change.
