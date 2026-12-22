import { Menu as Base } from '@base-ui/react/menu';
import { ChevronRightIcon } from '@tegaki-ui/icons';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';
import { Separator, type SeparatorProps } from './separator';

export const DropdownMenu = Base.Root;
export const DropdownMenuTrigger = Base.Trigger;
export const DropdownMenuGroup = Base.Group;
export const DropdownMenuSub = Base.SubmenuRoot;

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type DropdownMenuContentProps = Styled<ComponentProps<typeof Base.Popup>> &
  PositionerProps & { rough?: 1 | 2 | 3 };

export function DropdownMenuContent(all: DropdownMenuContentProps) {
  const [positioner, { rough, className, ...props }] = splitPositioner(all);
  return (
    <Base.Portal>
      <Base.Positioner
        {...positioner}
        sideOffset={positioner.sideOffset ?? 6}
        className="sk-popup-positioner"
      >
        <Base.Popup {...props} data-rough={rough} className={cx('sk-card', 'sk-menu', className)} />
      </Base.Positioner>
    </Base.Portal>
  );
}

type ItemVariant = { variant?: 'default' | 'destructive' };
const itemClass = (variant: ItemVariant['variant'], className?: string) =>
  cx('sk-menu__item', variant === 'destructive' ? 'sk-menu__item--destructive' : '', className);

export function DropdownMenuItem({
  variant,
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Item>> & ItemVariant) {
  return <Base.Item {...props} className={itemClass(variant, className)} />;
}

export function DropdownMenuLinkItem({
  variant,
  className,
  ...props
}: Styled<ComponentProps<typeof Base.LinkItem>> & ItemVariant) {
  return <Base.LinkItem {...props} className={itemClass(variant, className)} />;
}

export function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.SubmenuTrigger>>) {
  return (
    <Base.SubmenuTrigger {...props} className={itemClass('default', className)}>
      {children}
      <ChevronRightIcon className="sk-menu__more" />
    </Base.SubmenuTrigger>
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.GroupLabel>>) {
  return <Base.GroupLabel {...props} className={cx('sk-menu__label', className)} />;
}

export function DropdownMenuSeparator({ className, ...props }: SeparatorProps) {
  return <Separator {...props} className={cx('sk-menu__separator', className)} />;
}
