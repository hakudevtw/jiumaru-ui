import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import { Menu as Base } from '@base-ui/react/menu';
import { ChevronRightIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';
import { Scroller } from './scroll-area';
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
  const [positioner, { rough, className, children, ...props }] = splitPositioner(all);
  return (
    <Base.Portal>
      <Base.Positioner
        {...positioner}
        sideOffset={positioner.sideOffset ?? 6}
        className="sk-popup-positioner"
      >
        <Base.Popup {...props} data-rough={rough} className={cx('sk-card', 'sk-menu', className)}>
          {/* scrolls inside the frame, which stays put */}
          <Scroller className="sk-menu__list" tabIndex={undefined}>
            {children}
          </Scroller>
        </Base.Popup>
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

export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.CheckboxItem>>) {
  return (
    <Base.CheckboxItem
      {...props}
      className={itemClass('default', cx('sk-menu__choice', className))}
    >
      {children}
      <Base.CheckboxItemIndicator className="sk-menu__tick" />
    </Base.CheckboxItem>
  );
}

export const DropdownMenuRadioGroup = Base.RadioGroup;

export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.RadioItem>>) {
  return (
    <Base.RadioItem {...props} className={itemClass('default', cx('sk-menu__choice', className))}>
      {children}
      <Base.RadioItemIndicator className="sk-menu__tick" />
    </Base.RadioItem>
  );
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
