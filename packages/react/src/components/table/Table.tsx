import type { ReactNode } from "react";
import {
  Cell as AriaCell,
  Collection,
  Column as AriaColumn,
  Row as AriaRow,
  Table as AriaTable,
  TableBody as AriaTableBody,
  TableHeader as AriaTableHeader,
  useTableOptions,
  type CellProps as AriaCellProps,
  type ColumnProps as AriaColumnProps,
  type RowProps as AriaRowProps,
  type TableBodyProps as AriaTableBodyProps,
  type TableHeaderProps as AriaTableHeaderProps,
  type TableProps as AriaTableProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";
import { Checkbox } from "../checkbox/Checkbox.js";

type Align = "start" | "end";

export interface TableProps extends Omit<AriaTableProps, "className"> {
  className?: string;
}

/**
 * Rows of data with optional sorting (`sortDescriptor`) and selection (`selectionMode`). Needs
 * `aria-label` or `aria-labelledby`. Scrolls sideways inside its frame on narrow screens.
 */
export function Table({ className, ...rest }: TableProps) {
  return (
    <div className={cx("lds-table-frame", className)}>
      <AriaTable {...rest} className="lds-table" />
    </div>
  );
}

/** Header row. Adds the select-all column when the table allows selection. */
export function TableHeader<T extends object>({ columns, children, ...rest }: Omit<AriaTableHeaderProps<T>, "className">) {
  const { selectionBehavior, selectionMode } = useTableOptions();
  return (
    <AriaTableHeader {...rest} className="lds-table__header">
      {selectionBehavior === "toggle" && (
        <AriaColumn className="lds-table__column" data-selection="">
          {selectionMode === "multiple" ? <Checkbox slot="selection" /> : <span className="lds-visually-hidden">Selection</span>}
        </AriaColumn>
      )}
      <Collection {...(columns === undefined ? {} : { items: columns })}>{children}</Collection>
    </AriaTableHeader>
  );
}

export interface ColumnProps extends Omit<AriaColumnProps, "className" | "children"> {
  children: ReactNode;
  /** `end` for numbers, so they line up. */
  align?: Align;
}

export function Column({ children, align = "start", ...rest }: ColumnProps) {
  return (
    <AriaColumn {...rest} className="lds-table__column" data-align={align}>
      {({ allowsSorting, sortDirection }) => (
        <span className="lds-table__column-content">
          {children}
          {allowsSorting && (
            <svg className="lds-table__sort" data-direction={sortDirection ?? "none"} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={sortDirection === "ascending" ? "m7 14 5-5 5 5" : sortDirection === "descending" ? "m7 10 5 5 5-5" : "m7 15 5 5 5-5M7 9l5-5 5 5"} />
            </svg>
          )}
        </span>
      )}
    </AriaColumn>
  );
}

export function TableBody<T extends object>(props: Omit<AriaTableBodyProps<T>, "className">) {
  return <AriaTableBody {...props} className="lds-table__body" />;
}

/** One row. Adds its selection checkbox when the table allows selection. */
export function Row<T extends object>({ columns, children, ...rest }: Omit<AriaRowProps<T>, "className">) {
  const { selectionBehavior } = useTableOptions();
  return (
    <AriaRow {...rest} className="lds-table__row">
      {selectionBehavior === "toggle" && (
        <AriaCell className="lds-table__cell" data-selection="">
          <Checkbox slot="selection" />
        </AriaCell>
      )}
      <Collection {...(columns === undefined ? {} : { items: columns })}>{children}</Collection>
    </AriaRow>
  );
}

export interface CellProps extends Omit<AriaCellProps, "className"> {
  align?: Align;
}

export function Cell({ align = "start", ...rest }: CellProps) {
  return <AriaCell {...rest} className="lds-table__cell" data-align={align} />;
}
