# violet-kit

## 0.2.0

### Minor Changes

- b95fc34: Components move with a light spring. Buttons, days and page numbers press in; checks, radios and switches spring; the tab underline and the segmented pill glide between items; accordions open to their height; menus, popovers, selects, tooltips, dialogs, drawers and toasts animate in and out. New tokens `--vds-duration-slow` and `--vds-ease-spring` retime it, and `prefers-reduced-motion: reduce` turns it off.

  If you override these styles: the selected tab's underline is now `.vds-tabs__indicator` (was `.vds-tabs__tab[data-selected]::after`), the segmented control's fill is `.vds-segmented__indicator`, and a collapse's padding is on `.vds-collapse__content`.

## 0.1.4

### Patch Changes

- 521f66d: Scrollbars are thin and translucent everywhere: a clear track and a thumb in the theme's muted gray at 30% (55% while hovering the scroll area), set per theme, with a Safari fallback. Override with `--vds-scrollbar-thumb`, `--vds-scrollbar-thumb-hover` and `--vds-scrollbar-size`.

## 0.1.3

### Patch Changes

- 81729d2: The page background is now a glow of the main color fading into the warm gray. Accordion and tab hovers use the same light gray as the date picker. The third sample primary in the prebuilt stylesheet is now `orange` (`#F97316`) instead of `blue`. READMEs link to the live Storybook.
- Updated dependencies [81729d2]
  - violet-tokens@0.1.3

## 0.1.2

### Patch Changes

- 34df32f: Add a README and keywords to each package, so the npm pages show how to install and use them. The cascade layers are renamed from `lds.reset`, `lds.tokens` and `lds.components` to `vds.*`, finishing the rename to Violet.
- Updated dependencies [34df32f]
  - violet-tokens@0.1.2

## 0.1.1

### Patch Changes

- 462d921: Finish the rename from Lilac to Violet. CSS custom properties and classes change from `--lds-*` / `.lds-*` to `--vds-*` / `.vds-*`, the stored theme key from `lds-theme` to `vds-theme`, the CLI from `lilac-tokens` to `violet-tokens`, its config file from `lilac.config.json` to `violet.config.json`, and the default `data-primary` name from `lilac` to `violet`. Update any CSS overrides that target the old names.
- Updated dependencies [462d921]
  - violet-tokens@0.1.1

## 0.1.0

### Minor Changes

- 9960b5d: Publish as `violet-ui` and `violet-tokens` (the `@lilac` npm scope belongs to another account). Imports change from `@lilac/ui` to `violet-ui` and from `@lilac/tokens` to `violet-tokens`; CSS names (`--lds-*`, `lds-`) and the `lilac-tokens` command stay the same.
- 0780158: Add the remaining components: `Card`, `Badge`, `TagGroup`/`Tag`, `Alert`, `Progress`, `Loader`, `Skeleton`, `Tooltip`, `toast()`/`Toaster`, `Tabs`, `SegmentedControl`, `Breadcrumbs`, `Pagination`, `Menu`, `Popover`, `Dialog`, `Drawer`, `Accordion`/`Collapse`, `Stepper`, `Table` and `Calendar`/`DatePicker`. `Checkbox` children are now optional, for table selection. `@internationalized/date` is a dependency for date values.
- a09d286: Add `violet-ui`: the theme runtime (`ThemeProvider` with a runtime `primary`, `useTheme`, `ThemeScript`/`themeScript`, localStorage or cookie persistence, `getThemeFromCookie` from `violet-ui/server`), the prebuilt `violet-ui/styles.css`, and the first components — `Text`, `Box`, `Stack`, `Icon`, `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`/`Radio`, `Switch` and `Slider`.
- 327cd78: Neutrals are now a fixed warm gray for every primary, and the dark page background is the Lilac app's `#262624` (rail `#1F1E1D`). `generateNeutral()` no longer takes a color.

### Patch Changes

- Updated dependencies [09b5872]
- Updated dependencies [9960b5d]
- Updated dependencies [6cc2d7c]
- Updated dependencies [3090b50]
- Updated dependencies [327cd78]
  - violet-tokens@0.1.0
