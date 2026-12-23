import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/menubar.css';
import '@jiumaru-ui/core/focus.css';
import { Menubar as Base } from '@base-ui/react/menubar';
import { Menu } from '@base-ui/react/menu';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

/** A row of `DropdownMenu`s, each opened by a `MenubarTrigger`. */
export function Menubar({ className, ...props }: Styled<ComponentProps<typeof Base>>) {
  return <Base {...props} className={cx('sk-menubar', className)} />;
}

export function MenubarTrigger({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Menu.Trigger>>) {
  return (
    <Menu.Trigger {...props} className={cx('sk-menubar__trigger', 'sk-framed', className)}>
      {children}
    </Menu.Trigger>
  );
}
