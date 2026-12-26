'use client';
import { Mermaid } from '@jiumaru-ui/mermaid';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Separator,
} from '@jiumaru-ui/react';
import { CodeBlock } from './code-block';
import { InlineCode } from './inline-code';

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
  note: [when, avoid, draws, missing],
  labels,
  url,
}: {
  name: string;
  code: string;
  done: boolean;
  draft: string;
  see: string;
  close: string;
  copy: string;
  copied: string;
  /** When to use it, when not to, what is drawn and what is left out. */
  note: [string, string, string, string];
  labels: { avoid: string; draws: string; missing: string; official: string };
  /** Mermaid's page for this kind. */
  url: string;
}) {
  const row = (label: string, text: string) => (
    <div>
      <dt>
        <Badge variant="outline" rough={1}>
          {label}
        </Badge>
      </dt>
      <dd>
        <InlineCode text={text} />
      </dd>
    </div>
  );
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
        <DialogDescription>{when}</DialogDescription>
        <dl className="diagram-notes">{row(labels.avoid, avoid)}</dl>
        <Mermaid code={code} aria-label={name} />
        <CodeBlock code={code} label="mermaid" copy={copy} copied={copied} />
        <Separator />
        <dl className="diagram-notes">
          {row(labels.draws, draws)}
          {row(labels.missing, missing)}
        </dl>
        <DialogFooter>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<a href={url} target="_blank" rel="noreferrer" />}
          >
            {labels.official} ↗
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
