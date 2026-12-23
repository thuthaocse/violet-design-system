import type { ReactNode } from "react";
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  Link,
  type BreadcrumbProps as AriaBreadcrumbProps,
  type BreadcrumbsProps as AriaBreadcrumbsProps,
} from "react-aria-components";
import { cx } from "../../utils/cx.js";

export interface BreadcrumbsProps<T extends object> extends Omit<AriaBreadcrumbsProps<T>, "className"> {
  /** Names the navigation landmark. Defaults to "Breadcrumb". */
  label?: string;
  className?: string;
}

/** Where you are. The last item is the current page and is not a link. */
export function Breadcrumbs<T extends object>({ label = "Breadcrumb", className, ...rest }: BreadcrumbsProps<T>) {
  return (
    <nav aria-label={label} className={cx("lds-breadcrumbs", className)}>
      <AriaBreadcrumbs {...rest} className="lds-breadcrumbs__list" />
    </nav>
  );
}

export interface BreadcrumbProps extends Omit<AriaBreadcrumbProps, "className" | "children"> {
  /** Where the item goes. The last item is the current page and renders as text. */
  href?: string;
  children: ReactNode;
}

export function Breadcrumb({ href, children, ...rest }: BreadcrumbProps) {
  return (
    <AriaBreadcrumb {...rest} className="lds-breadcrumbs__item">
      {({ isCurrent }) =>
        isCurrent ? (
          <span className="lds-breadcrumbs__current" aria-current="page">{children}</span>
        ) : (
          <>
            <Link className="lds-breadcrumbs__link" {...(href === undefined ? {} : { href })}>
              {children}
            </Link>
            <svg className="lds-breadcrumbs__separator" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </>
        )
      }
    </AriaBreadcrumb>
  );
}
