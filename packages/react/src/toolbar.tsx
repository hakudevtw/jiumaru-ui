import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/toolbar.css';
import '@jiumaru-ui/core/focus.css';
import { Toolbar as Base } from '@base-ui/react/toolbar';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

/** Controls reached with the arrow keys. Name it with `aria-label`. */
export function Toolbar({ className, ...props }: Styled<ComponentProps<typeof Base.Root>>) {
  return <Base.Root {...props} className={cx('sk-toolbar', className)} />;
}

/** Pass `render={<Button />}` or `render={<Toggle />}` to draw it. */
export const ToolbarButton = Base.Button;

export function ToolbarSeparator({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Separator>>) {
  return <Base.Separator {...props} className={cx('sk-sep', className)} />;
}
