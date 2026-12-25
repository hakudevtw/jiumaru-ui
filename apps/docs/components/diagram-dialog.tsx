'use client';
import { Mermaid } from '@jiumaru-ui/mermaid';
import { Button, Dialog, DialogContent, DialogTitle, DialogTrigger } from '@jiumaru-ui/react';
import { CodeBlock } from './code-block';

/** A diagram kind's sample, drawn with its code, without lengthening the page. Yellow while a draft. */
export function DiagramDialog({
  name,
  code,
  done,
  draft,
  see,
  close,
  copy,
  copied,
}: {
  name: string;
  code: string;
  done: boolean;
  draft: string;
  see: string;
  close: string;
  copy: string;
  copied: string;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className={done ? undefined : 'diagram-draft'}
            aria-label={`${done ? see : draft}: ${name}`}
          />
        }
      >
        {done ? see : draft}
      </DialogTrigger>
      <DialogContent closeLabel={close} className="diagram-dialog">
        <DialogTitle>{name}</DialogTitle>
        <Mermaid code={code} aria-label={name} />
        <CodeBlock code={code} label="mermaid" copy={copy} copied={copied} />
      </DialogContent>
    </Dialog>
  );
}
