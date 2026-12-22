import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/focus.css';
import '@tegaki-ui/core/collapsible.css';
import { Collapsible as Base } from '@base-ui/react/collapsible';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

export const Collapsible = Base.Root;
/** Pass `render={<Button />}` to draw it as a button. */
export const CollapsibleTrigger = Base.Trigger;

export function CollapsiblePanel({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Panel>>) {
  return <Base.Panel {...props} className={cx('sk-collapsible__panel', className)} />;
}
