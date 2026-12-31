import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import { ContextMenu as Base } from '@base-ui/react/context-menu';
import type { ComponentProps } from 'react';
import { cx } from './cx';
import { DropdownMenuContent, type DropdownMenuContentProps } from './dropdown-menu';

export const ContextMenu = Base.Root;

// what had focus inside the area when its menu opened; only one can be open at a time
let opener: HTMLElement | null = null;

export function ContextMenuTrigger({
  onContextMenu,
  className,
  ...props
}: ComponentProps<typeof Base.Trigger>) {
  return (
    <Base.Trigger
      {...props}
      className={
        typeof className === 'function'
          ? (state) => cx('sk-context-trigger', className(state))
          : cx('sk-context-trigger', className)
      }
      onContextMenu={(event) => {
        const focused = document.activeElement;
        opener =
          focused instanceof HTMLElement && event.currentTarget.contains(focused) ? focused : null;
        onContextMenu?.(event);
      }}
    />
  );
}

/**
 * Base UI builds both menus from the same parts, so items are the DropdownMenu ones. On its own it
 * gives focus back to whatever had it last, which may be a field elsewhere on the page.
 */
export function ContextMenuContent(props: DropdownMenuContentProps) {
  return <DropdownMenuContent finalFocus={() => opener ?? false} {...props} />;
}
