'use client';
import { Mermaid } from '@jiumaru-ui/mermaid';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@jiumaru-ui/react';
import { CodeBlock } from './code-block';

/** A draft diagram kind: its sample drawn, with the code, without lengthening the page. */
export function DiagramDialog({
  name,
  code,
  draft,
  see,
  close,
  copy,
  copied,
}: {
  name: string;
  code: string;
  draft: string;
  see: string;
  close: string;
  copy: string;
  copied: string;
}) {
  return (
    <span className="diagram-draft">
      <Badge variant="outline">{draft}</Badge>
      <Dialog>
        <DialogTrigger
          render={<Button variant="outline" size="sm" aria-label={`${see}: ${name}`} />}
        >
          {see}
        </DialogTrigger>
        <DialogContent closeLabel={close} className="diagram-dialog">
          <DialogTitle>{name}</DialogTitle>
          <Mermaid code={code} aria-label={name} />
          <CodeBlock code={code} label="mermaid" copy={copy} copied={copied} />
        </DialogContent>
      </Dialog>
    </span>
  );
}
