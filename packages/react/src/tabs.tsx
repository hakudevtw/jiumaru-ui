import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/tabs.css';
import '@jiumaru-ui/core/focus.css';
import { Tabs as Base } from '@base-ui/react/tabs';
import type { ComponentProps } from 'react';
import { cx } from './cx';
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type TabsProps = Styled<ComponentProps<typeof Base.Root>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function Tabs({ rough, className, ...props }: TabsProps) {
  return <Base.Root {...props} data-rough={rough} className={cx('sk-tabs', className)} />;
}

export function TabsList({ className, ...props }: Styled<ComponentProps<typeof Base.List>>) {
  return <Base.List {...props} className={cx('sk-tabs__list', className)} />;
}

export function TabsTrigger({ className, ...props }: Styled<ComponentProps<typeof Base.Tab>>) {
  return <Base.Tab {...props} className={cx('sk-tabs__tab', className)} />;
}

export function TabsContent({ className, ...props }: Styled<ComponentProps<typeof Base.Panel>>) {
  return <Base.Panel {...props} className={cx('sk-card', 'sk-tabs__panel', className)} />;
}
