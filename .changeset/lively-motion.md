---
"violet-kit": minor
---

Components move with a light spring. Buttons, days and page numbers press in; checks, radios and switches spring; the tab underline and the segmented pill glide between items; accordions open to their height; menus, popovers, selects, tooltips, dialogs, drawers and toasts animate in and out. New tokens `--vds-duration-slow` and `--vds-ease-spring` retime it, and `prefers-reduced-motion: reduce` turns it off.

If you override these styles: the selected tab's underline is now `.vds-tabs__indicator` (was `.vds-tabs__tab[data-selected]::after`), the segmented control's fill is `.vds-segmented__indicator`, and a collapse's padding is on `.vds-collapse__content`.
