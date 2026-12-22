/** Renders `words between backticks` as code, so the same string also reads as Markdown. */
export function InlineCode({ text }: { text: string }) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}
