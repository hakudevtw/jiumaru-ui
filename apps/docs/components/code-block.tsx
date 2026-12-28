'use client';
import { CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';
import { useRef, useState } from 'react';
import { highlight } from 'sugar-high';
import { copyText } from '../lib/copy';

export function CodeBlock({
  code,
  copy,
  copied,
  label = 'tsx',
  fold,
}: {
  code: string;
  copy: string;
  copied: string;
  /** Shown in the bar above the code; `bash` is left uncoloured. */
  label?: string;
  /**
   * For a place that already scrolls: long code is cut short and does not scroll up and down
   * itself, with a button by this name to show the rest.
   */
  fold?: string;
}) {
  const shown = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);
  const [open, setOpen] = useState(false);
  // about what fits in the cut
  const long = fold !== undefined && code.trimEnd().split('\n').length > 8;
  return (
    <div className="source">
      <div className="source__bar">
        <span lang="en">{label}</span>
        <Button
          variant="ghost"
          size="sm"
          aria-label={done ? copied : `${copy} ${label}`}
          onClick={async () => {
            if (!shown.current || !(await copyText(code, shown.current))) return;
            setDone(true);
            setTimeout(() => setDone(false), 1500);
          }}
        >
          {done ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </div>
      <pre
        lang="en"
        tabIndex={0}
        data-fold={fold === undefined ? undefined : long && !open ? 'cut' : 'open'}
      >
        {label === 'bash' ? (
          <code ref={shown}>{code}</code>
        ) : (
          // sugar-high escapes the source it is given
          <code ref={shown} dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        )}
      </pre>
      {long && !open && (
        <Button variant="ghost" size="sm" className="source__more" onClick={() => setOpen(true)}>
          {fold}
        </Button>
      )}
    </div>
  );
}
