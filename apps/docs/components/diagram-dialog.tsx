'use client';
import { Mermaid, preloadMermaid } from '@jiumaru-ui/mermaid';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  ScrollArea,
  Separator,
} from '@jiumaru-ui/react';
import { useCallback, useRef, useState } from 'react';
import { CodeBlock } from './code-block';
import { InlineCode } from './inline-code';
import { ScrollHint } from './scroll-hint';

// once pressed or scrolled, the reader knows: not shown again until the page is loaded anew
let known = false;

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
  labels: {
    badFor: string;
    draws: string;
    missing: string;
    official: string;
  };
  /** Mermaid's page for this kind. */
  url: string;
}) {
  const [more, setMore] = useState(false);
  const view = useRef<Element>(null);
  // the popup mounts on opening, and grows when the diagram has been drawn
  const watch = useCallback((root: HTMLDivElement | null) => {
    const port = root?.querySelector('.sk-scroll__viewport');
    if (!port?.firstElementChild) return;
    view.current = port;
    const check = () => {
      if (port.scrollTop > 8) known = true;
      setMore(!known && port.scrollHeight - port.clientHeight > 40);
    };
    const sizes = new ResizeObserver(check);
    sizes.observe(port);
    sizes.observe(port.firstElementChild);
    port.addEventListener('scroll', check, { passive: true });
    return () => {
      sizes.disconnect();
      port.removeEventListener('scroll', check);
    };
  }, []);
  const down = () => {
    known = true;
    setMore(false);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.current?.scrollBy({
      top: view.current.clientHeight * 0.8,
      behavior: still ? 'auto' : 'smooth',
    });
  };
  const row = (label: string, text: string) => (
    <div>
      <dt>{label}</dt>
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
            onPointerEnter={() => preloadMermaid(code)}
            onFocus={() => preloadMermaid(code)}
          />
        }
      >
        {done ? see : draft}
      </DialogTrigger>
      <DialogContent closeLabel={close} className="diagram-dialog">
        <DialogTitle>{name}</DialogTitle>
        <DialogDescription>{when}</DialogDescription>
        <ScrollArea ref={watch} className="diagram-dialog__body">
          <Mermaid code={code} aria-label={name} />
          <CodeBlock code={code} label="mermaid" copy={copy} copied={copied} />
          <Separator />
          <dl className="diagram-notes">
            {row(labels.badFor, avoid)}
            {row(labels.draws, draws)}
            {row(labels.missing, missing)}
          </dl>
        </ScrollArea>
        <DialogFooter className="diagram-dialog__foot">
          {more && <ScrollHint onPress={down} />}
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
