# violet-tokens

## 0.1.3

### Patch Changes

- 81729d2: The page background is now a glow of the main color fading into the warm gray. Accordion and tab hovers use the same light gray as the date picker. The third sample primary in the prebuilt stylesheet is now `orange` (`#F97316`) instead of `blue`. READMEs link to the live Storybook.

## 0.1.2

### Patch Changes

- 34df32f: Add a README and keywords to each package, so the npm pages show how to install and use them. The cascade layers are renamed from `lds.reset`, `lds.tokens` and `lds.components` to `vds.*`, finishing the rename to Violet.

## 0.1.1

### Patch Changes

- 462d921: Finish the rename from Lilac to Violet. CSS custom properties and classes change from `--lds-*` / `.lds-*` to `--vds-*` / `.vds-*`, the stored theme key from `lds-theme` to `vds-theme`, the CLI from `lilac-tokens` to `violet-tokens`, its config file from `lilac.config.json` to `violet.config.json`, and the default `data-primary` name from `lilac` to `violet`. Update any CSS overrides that target the old names.

## 0.1.0

### Minor Changes

- 09b5872: Add the OKLCH color engine: `generatePalette` (12 steps per theme), the contrast solver, semantic roles, three-stop gradients, `createTheme`/`emitCss` (`data-theme` and `data-primary` scoped custom properties, including `--lds-brand`) and the `lilac-tokens` CLI.
- 9960b5d: Publish as `violet-ui` and `violet-tokens` (the `@lilac` npm scope belongs to another account). Imports change from `@lilac/ui` to `violet-ui` and from `@lilac/tokens` to `violet-tokens`; CSS names (`--lds-*`, `lds-`) and the `lilac-tokens` command stay the same.
- 3090b50: `lilac-tokens` reads the base color from `lilac.config.json` (`{ "primary": "#…" }`) in the working directory, or from `--config <file>`. `--primary` still wins over the file.
- 327cd78: Neutrals are now a fixed warm gray for every primary, and the dark page background is the Lilac app's `#262624` (rail `#1F1E1D`). `generateNeutral()` no longer takes a color.

### Patch Changes

- 6cc2d7c: The `lilac-tokens` command now links on a fresh install, before `dist/` is built (fixes `lilac-tokens: not found` in workspaces and CI).
