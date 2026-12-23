/** Joins class names, skipping empty ones. Every component uses it to append the consumer's `className`. */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(" ");
}
