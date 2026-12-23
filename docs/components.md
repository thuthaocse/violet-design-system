# Components

Install and import the stylesheet once:

```tsx
import "violet-kit/styles.css";
import { Button, ThemeProvider } from "violet-kit";

<ThemeProvider primary="#6B49E9">
  <Button>Publish</Button>
</ThemeProvider>;
```

Every component has a stable `vds-<name>` class, states as `data-*` attributes (React Aria's
`data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, `data-invalid`,
`data-selected`) and variants as `data-intent` / `data-variant` / `data-size`. Override with any
CSS that targets those; never rely on generated class names.

Storybook (`pnpm --filter @violet/storybook dev`) shows each one in both themes × the three sample
primaries, with Theme and Primary in the toolbar.

## Foundations (M1)

| Component | Props | Notes |
| --- | --- | --- |
| `Text` | `as`, `size` xs–2xl, `tone` default/muted, `weight`, `mono` | Headings: `<Text as="h2" size="xl">` |
| `Box` | `as`, `padding`, `paddingInline`, `paddingBlock` (4 px steps), `surface` | `surface` paints the gradient panel |
| `Stack` | `gap`, `direction`, `align`, `justify`, `wrap` | Flex layout on the spacing scale |
| `Icon` | `size` sm/md/lg, `label` | Any SVG; decorative unless `label` is set |

## Actions and inputs (M2)

| Component | Props | Notes |
| --- | --- | --- |
| `Button` | `intent` primary/info/danger/success/secondary, `variant` solid-gradient/outlined/plain, `size` sm/md/lg (44/48/56 px), `loading`, `startIcon`, `endIcon` | Solid variants glow; `loading` keeps the label and ignores presses |
| `IconButton` | `aria-label` (required), `shape` square/round, plus Button props | Defaults to the neutral `secondary` intent |
| `Input` | `label`, `description`, `errorMessage`, `startIcon`, `endSlot`, React Aria `TextField` props | Shows `validate` / native messages when no `errorMessage` is given |
| `Textarea` | Input props + `maxLength`, `rows` | Live `n / max` counter |
| `Select`, `SelectItem` | `label`, `description`, `errorMessage`, `items`, React Aria `Select` props | Selected option shows a check |
| `Checkbox` | React Aria `Checkbox` props | Supports `isIndeterminate`, `isInvalid` |
| `RadioGroup`, `Radio` | `label`, `appearance` default/cards | Arrow keys move the selection |
| `Switch` | React Aria `Switch` props | For settings that apply at once |
| `Slider` | `label`, `formatOptions`, React Aria `Slider` props | The value is always shown as text |

## Display and feedback (M3)

| Component | Props | Notes |
| --- | --- | --- |
| `Card` | `as`, `elevation` flat/raised, `href` | With `href` the whole card is a link |
| `Badge` | `intent` (+ `warning`), `variant` subtle/solid, `dot` | Words carry the status; color reinforces it |
| `TagGroup`, `Tag` | `label`, `onRemove`, React Aria `TagGroup` props | Remove with the × button or Delete/Backspace |
| `Alert` | `intent`, `title`, `actions`, `onDismiss` | `danger` uses `role="alert"`, others `role="status"` |
| `Progress` | `label`, `value`, `intent`, `description`, `isIndeterminate` | Value always shown as text |
| `Loader`, `Skeleton` | `label`, `hideLabel`; `width`, `height`, `shape` | Mark the loading region `aria-busy="true"` |
| `Tooltip` | `content`, `placement`, React Aria `TooltipTrigger` props | Wraps one focusable element; shows on hover and focus |
| `toast()`, `Toaster` | `title`, `description`, `intent`, `action`, `timeout` | Render `<Toaster />` once. Toasts with an action stay until dismissed. Built on React Aria's toast API, which is still marked unstable; our API stays the same if it changes |

## Navigation and overlays (M4)

| Component | Props | Notes |
| --- | --- | --- |
| `Tabs`, `TabList`, `Tab`, `TabPanel` | React Aria `Tabs` props | `TabList` needs `aria-label` |
| `SegmentedControl`, `SegmentedItem` | `value`, `defaultValue`, `onChange`, `aria-label` | Exactly one item is always selected |
| `Breadcrumbs`, `Breadcrumb` | `label`; `href` | The last item is the current page, rendered as text |
| `Pagination` | `page`, `pageCount`, `onPageChange` or `getPageHref`, `summary` | Buttons, or links when pages have URLs |
| `MenuTrigger`, `Menu`, `MenuItem`, `MenuSeparator` | `onAction`; `icon`, `shortcut`, `intent="danger"` | End labels that open more with "…" |
| `DialogTrigger`, `Popover` | `title`, `placement` | Non-modal; Escape or an outside click closes it |
| `Dialog` | `title`, `footer`, `role` dialog/alertdialog, `isOpen` | `children`/`footer` can be functions that receive `close` |
| `Drawer` | Dialog props + `placement` start/end | Full width on phones |
| `Accordion`, `Collapse` | `allowsMultipleExpanded`; `title`, `headingLevel` | `Collapse` also works alone |
| `Stepper` | `steps`, `current`, `orientation` | Display only |

## Data (M5)

| Component | Props | Notes |
| --- | --- | --- |
| `Table`, `TableHeader`, `Column`, `TableBody`, `Row`, `Cell` | React Aria `Table` props; `allowsSorting`, `align` | `selectionMode` adds checkbox columns; `renderEmptyState` on `TableBody` |
| `Calendar` | React Aria `Calendar` props | Values are `@internationalized/date` objects (`new CalendarDate(2026, 12, 29)`, `parseDate`) |
| `DatePicker` | `label`, `description`, `errorMessage`, `minValue`, React Aria `DatePicker` props | Type segment by segment or pick from the calendar |
