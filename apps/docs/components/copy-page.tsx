'use client';
import { CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';
import { useState } from 'react';
import { copyText } from '../lib/copy';

/** Copies the page as Markdown, to hand to an AI assistant. */
export function CopyPage({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      size="sm"
      onClick={async ({ currentTarget }) => {
        // only the name gets selected if it fails: the whole page looks as if the buttons came along
        const name = currentTarget.closest('article')?.querySelector('h1') ?? currentTarget;
        if (!(await copyText(text, name))) return;
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? done : label}
    </Button>
  );
}
