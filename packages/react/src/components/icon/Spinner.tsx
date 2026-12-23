/** Decorative spinning ring. Pair it with visible text or an `aria-busy`/pending owner. */
export function Spinner() {
  return (
    <svg className="lds-spinner" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle className="lds-spinner__track" cx="12" cy="12" r="9" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  );
}
