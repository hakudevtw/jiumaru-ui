import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/arrow.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/collapsible.css';
import { Collapsible as Base } from '@base-ui/react/collapsible';
import type { ComponentProps } from 'react';
import { Arrow } from './arrow';
import { cx } from './cx';
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type CollapsibleProps = Styled<ComponentProps<typeof Base.Root>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** One framed block that grows when opened. For several in a row use `Accordion`. */
export function Collapsible({ rough, className, ...props }: CollapsibleProps) {
  return (
    <Base.Root
      {...props}
      data-rough={rough}
      className={cx('sk-card', 'sk-collapsible', className)}
    />
  );
}

export function CollapsibleTrigger({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Trigger>>) {
  return (
    <Base.Trigger {...props} className={cx('sk-collapsible__trigger', 'sk-framed', className)}>
      {children}
      <Arrow />
    </Base.Trigger>
  );
}

export function CollapsiblePanel({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Panel>>) {
  return (
    <Base.Panel {...props} className={cx('sk-collapsible__panel', className)}>
      <div className="sk-collapsible__body">{children}</div>
    </Base.Panel>
  );
}
