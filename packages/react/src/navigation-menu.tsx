import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/navigation-menu.css';
import '@jiumaru-ui/core/focus.css';
import { NavigationMenu as Base } from '@base-ui/react/navigation-menu';
import { ChevronDownIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

export const NavigationMenuItem = Base.Item;

/** Renders the list and the panel that the items' content opens into. */
export function NavigationMenu({
  className,
  children,
  rough,
  ...props
}: Styled<ComponentProps<typeof Base.Root>> & { rough?: 1 | 2 | 3 }) {
  return (
    <Base.Root {...props} className={cx('sk-nav', className)}>
      <Base.List className="sk-nav__list">{children}</Base.List>
      <Base.Portal>
        <Base.Positioner align="start" sideOffset={8} className="sk-popup-positioner">
          <Base.Popup data-rough={rough} className="sk-card sk-nav__popup">
            <Base.Viewport />
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export function NavigationMenuTrigger({
  className,
  children,
  active,
  ...props
}: Styled<ComponentProps<typeof Base.Trigger>> & {
  /** The page you are on is inside this one's panel. */
  active?: boolean;
}) {
  return (
    <Base.Trigger
      {...props}
      data-active={active ? '' : undefined}
      className={cx('sk-nav__link', 'sk-framed', className)}
    >
      {children}
      <ChevronDownIcon aria-hidden="true" />
    </Base.Trigger>
  );
}

export function NavigationMenuContent({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Content>>) {
  return <Base.Content {...props} className={cx('sk-nav__content', className)} />;
}

export function NavigationMenuLink({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Link>>) {
  return (
    <Base.Link {...props} className={cx('sk-nav__link', 'sk-framed', className)}>
      {children}
    </Base.Link>
  );
}
