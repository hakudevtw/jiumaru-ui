'use client';
import { Button } from '@tegaki-ui/react';
import { useState } from 'react';

export function CodeBlock({ code, copy, copied }: { code: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="source">
      <Button
        size="sm"
        onClick={async () => {
          await navigator.clipboard.writeText(code);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }}
      >
        {done ? copied : copy}
      </Button>
      <pre lang="en" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
