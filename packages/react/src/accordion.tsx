import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/arrow.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/accordion.css';
import '@jiumaru-ui/core/focus.css';
import { Accordion as Base } from '@base-ui/react/accordion';
import type { ComponentProps } from 'react';
import { Arrow } from './arrow';
import { cx } from './cx';
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type AccordionProps = Styled<ComponentProps<typeof Base.Root>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function Accordion({ rough, className, ...props }: AccordionProps) {
  return <Base.Root {...props} data-rough={rough} className={cx('sk-accordion', className)} />;
}

export function AccordionItem({ className, ...props }: Styled<ComponentProps<typeof Base.Item>>) {
  return <Base.Item {...props} className={cx('sk-accordion__item', className)} />;
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Trigger>>) {
  return (
    <Base.Header className="sk-accordion__header">
      <Base.Trigger {...props} className={cx('sk-accordion__trigger', 'sk-framed', className)}>
        {children}
        <Arrow />
      </Base.Trigger>
    </Base.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Panel>>) {
  return (
    <Base.Panel {...props} className={cx('sk-accordion__panel', className)}>
      <div className="sk-accordion__body">{children}</div>
    </Base.Panel>
  );
}
