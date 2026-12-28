'use client';

/** A script the browser runs while reading the page. Drawn again in the browser, as when the language
 * changes, it is plain text: it would not run there, and React warns about one that looks like it
 * would (Next's guide, preventing-flash-before-hydration). */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
