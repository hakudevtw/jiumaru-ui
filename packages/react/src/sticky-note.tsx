import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/sticky-note.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type StickyNoteProps = ComponentProps<'div'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function StickyNote({ rough, className, ...props }: StickyNoteProps) {
  return <div {...props} data-rough={rough} className={cx('sk-note', className)} />;
}
