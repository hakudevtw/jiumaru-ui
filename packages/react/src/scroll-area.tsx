import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/scroll-area.css';
import '@tegaki-ui/core/focus.css';
import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

/** Give it a height; what does not fit scrolls. */
export function ScrollArea({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Root>>) {
  return (
    <Base.Root {...props} className={cx('sk-scroll', className)}>
      <Base.Viewport className="sk-scroll__viewport">{children}</Base.Viewport>
      <Base.Scrollbar className="sk-scroll__bar">
        <Base.Thumb className="sk-scroll__thumb" />
      </Base.Scrollbar>
    </Base.Root>
  );
}
