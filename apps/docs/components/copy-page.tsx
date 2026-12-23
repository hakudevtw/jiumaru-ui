'use client';
import { CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';
import { useState } from 'react';

/** Copies the page as Markdown, to hand to an AI assistant. */
export function CopyPage({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="copy-page">
      <Button
        variant="ghost"
        size="sm"
        onClick={async () => {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? done : label}
      </Button>
    </div>
  );
}
