import { SelectionIndicator } from "react-aria-components";

// React Aria's indicator calls `getAnimations` unguarded, which jsdom lacks: without this check it
// would crash the unit tests of every app that renders tabs. The server counts as able to animate.
const canAnimate = typeof Element === "undefined" || "getAnimations" in Element.prototype;

/** The mark of the selected item in a list; it glides from the item selected before. */
export function GlidingIndicator({ isSelected, className }: { isSelected: boolean; className: string }) {
  if (canAnimate) return <SelectionIndicator className={className} />;
  return isSelected ? <div className={className} /> : null;
}
