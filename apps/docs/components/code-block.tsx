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
}: {
  code: string;
  copy: string;
  copied: string;
  /** Shown in the bar above the code; `bash` is left uncoloured. */
  label?: string;
}) {
  const shown = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);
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
      <pre lang="en" tabIndex={0}>
        {label === 'bash' ? (
          <code ref={shown}>{code}</code>
        ) : (
          // sugar-high escapes the source it is given
          <code ref={shown} dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        )}
      </pre>
    </div>
  );
}
