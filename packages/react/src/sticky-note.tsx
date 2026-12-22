import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/sticky-note.css';
import type { ComponentProps } from 'react';

export type StickyNoteProps = ComponentProps<'div'> & { rough?: 1 | 2 | 3 };

export function StickyNote({ rough, className, ...props }: StickyNoteProps) {
  return (
    <div
      {...props}
      data-rough={rough}
      className={['sk-note', className].filter(Boolean).join(' ')}
    />
  );
}
