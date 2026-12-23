import type { ReactNode } from "react";
import { Button as AriaButton, Link } from "react-aria-components";
import { cx } from "../../utils/cx.js";

/**
 * Page numbers to show: always the first and last page and the current page with one neighbor on
 * each side; gaps become `"gap"`. A gap of one page shows that page instead, so the list never
 * hides a single number behind an ellipsis.
 */
export function paginationItems(page: number, pageCount: number): Array<number | "gap"> {
  const shown = new Set([1, pageCount, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pageCount));
  const sorted = [...shown].sort((a, b) => a - b);
  const items: Array<number | "gap"> = [];
  let previous = 0;
  for (const n of sorted) {
    if (n - previous === 2) items.push(n - 1);
    else if (n - previous > 2) items.push("gap");
    items.push(n);
    previous = n;
  }
  return items;
}

export interface PaginationProps {
  /** Current page, from 1. */
  page: number;
  pageCount: number;
  /** Called with the new page when a button is pressed. */
  onPageChange?: (page: number) => void;
  /** When set, pages are links (the URL holds the page) instead of buttons. */
  getPageHref?: (page: number) => string;
  /** Names the navigation landmark. Defaults to "Pagination". */
  label?: string;
  /** Text under the pages, e.g. "Sessions 21 to 40 of 236". */
  summary?: ReactNode;
  className?: string;
}

const previousIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
const nextIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

/** Moves between pages of a long list. The current page uses the primary gradient. */
export function Pagination({ page, pageCount, onPageChange, getPageHref, label = "Pagination", summary, className }: PaginationProps) {
  const control = (target: number, name: string, content: ReactNode, current = false) => {
    const disabled = target < 1 || target > pageCount;
    const common = { className: "vds-pagination__page", "aria-label": name, isDisabled: disabled, ...(current ? { "aria-current": "page" as const } : {}) };
    return getPageHref && !disabled ? (
      <Link {...common} href={getPageHref(target)}>{content}</Link>
    ) : (
      <AriaButton {...common} onPress={() => onPageChange?.(target)}>{content}</AriaButton>
    );
  };
  return (
    <nav aria-label={label} className={cx("vds-pagination", className)}>
      <ul className="vds-pagination__list">
        <li>{control(page - 1, "Previous page", previousIcon)}</li>
        {paginationItems(page, pageCount).map((item, index) => (
          <li key={item === "gap" ? `gap-${index}` : item}>
            {item === "gap" ? (
              <span className="vds-pagination__gap" aria-hidden="true">…</span>
            ) : (
              control(item, `Page ${item}`, item, item === page)
            )}
          </li>
        ))}
        <li>{control(page + 1, "Next page", nextIcon)}</li>
      </ul>
      {summary && <p className="vds-pagination__summary">{summary}</p>}
    </nav>
  );
}
