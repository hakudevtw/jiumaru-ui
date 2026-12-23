import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/scroll-area.css';
import '@jiumaru-ui/core/focus.css';
import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import type { ComponentProps, ReactNode } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

// Watched, so the thumb follows when what is inside changes. Words wrap unless it scrolls sideways.
const Content = ({ fit, children }: { fit?: boolean; children?: ReactNode }) => (
  <Base.Content className="sk-scroll__content" style={fit ? undefined : { minWidth: 0 }}>
    {children}
  </Base.Content>
);

/** The scrolling part inside a menu, a panel or a table; `className` goes on what scrolls. */
export function Scroller({
  orientation = 'vertical',
  children,
  ...viewport
}: ComponentProps<typeof Base.Viewport> & { orientation?: 'vertical' | 'horizontal' }) {
  return (
    <Base.Root className="sk-scroll sk-scroll--inside" data-axis={orientation}>
      <Base.Viewport {...viewport}>
        <Content fit={orientation === 'horizontal'}>{children}</Content>
      </Base.Viewport>
      <Base.Scrollbar orientation={orientation} className="sk-scroll__bar">
        <Base.Thumb className="sk-scroll__thumb" />
      </Base.Scrollbar>
    </Base.Root>
  );
}

/** Give it a height; what does not fit scrolls. */
export function ScrollArea({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Root>>) {
  return (
    <Base.Root {...props} className={cx('sk-scroll', className)}>
      <Base.Viewport className="sk-scroll__viewport">
        <Content>{children}</Content>
      </Base.Viewport>
      <Base.Scrollbar className="sk-scroll__bar">
        <Base.Thumb className="sk-scroll__thumb" />
      </Base.Scrollbar>
    </Base.Root>
  );
}
