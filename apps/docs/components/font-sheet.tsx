'use client';
import { useEffect, useRef } from 'react';

// as soon as the file is in, without waiting for React
const APPLY = `(function(l){l.sheet?l.media='all':l.addEventListener('load',function(){l.media='all'})})(document.currentScript.previousElementSibling)`;

/** The site's web fonts, not holding up the first paint: text shows in a local face until then. */
export function FontSheet({ href }: { href: string }) {
  const link = useRef<HTMLLinkElement>(null);
  // a change of language is not a page load, so the script above does not run again
  useEffect(() => {
    link.current!.media = 'all';
  }, [href]);
  return (
    <>
      <link rel="preload" as="style" href={href} />
      {/* for print until it has loaded, which is what keeps it from blocking */}
      <link ref={link} rel="stylesheet" href={href} media="print" suppressHydrationWarning />
      {/* only ever run from the server's HTML; the other type keeps React from warning */}
      <script
        type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
        dangerouslySetInnerHTML={{ __html: APPLY }}
        suppressHydrationWarning
      />
      <noscript>
        <link rel="stylesheet" href={href} />
      </noscript>
    </>
  );
}
