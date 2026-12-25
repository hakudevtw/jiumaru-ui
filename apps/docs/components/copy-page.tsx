'use client';
import { CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@jiumaru-ui/react';
import { useState } from 'react';
import { copyText } from '../lib/copy';

/** Copies the page as Markdown, to hand to an AI assistant. */
export function CopyPage({
  text,
  label,
  hint,
  done,
}: {
  text: string;
  label: string;
  /** What it is good for. */
  hint: string;
  done: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-description={hint}
            size="sm"
            onClick={async ({ currentTarget }) => {
              const page = currentTarget.closest('article') ?? currentTarget;
              if (!(await copyText(text, page, [done, hint]))) return;
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          />
        }
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? done : label}
      </TooltipTrigger>
      {/* above, it would cover the search box */}
      <TooltipContent side="bottom">{hint}</TooltipContent>
    </Tooltip>
  );
}
