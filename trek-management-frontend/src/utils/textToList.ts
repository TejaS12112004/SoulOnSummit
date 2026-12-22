/**
 * Turns free text typed by an admin into list items.
 * - Several lines: one item per line.
 * - A single line such as "Meals, Tents, Guide": split on commas/semicolons,
 *   ignoring commas inside brackets or numbers.
 * - A single full sentence is kept as one item.
 * Leading bullets and numbering ("-", "•", "1.") are removed.
 */
export function textToList(text?: string | null): string[] {
  const clean = (item: string) => item.trim().replace(/^(?:[-*•●▪✓✔]\s*|\d{1,2}[.)]\s+)/, '').trim()

  const lines = (text ?? '').split(/\r?\n/).map(clean).filter(Boolean)
  if (lines.length !== 1) return lines

  const [line] = lines
  if (/[.!?](\s|$)/.test(line)) return lines
  return line.split(/[;,](?!\d)(?![^(]*\))/).map(clean).filter(Boolean)
}

/** Text from the admin form wins; otherwise fall back to the structured list titles. */
export function trekListItems(text?: string | null, items?: { title: string }[] | null): string[] {
  const fromText = textToList(text)
  return fromText.length > 0 ? fromText : (items ?? []).map((item) => item.title)
}
