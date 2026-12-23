import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/arrow.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import '@jiumaru-ui/core/select.css';
import '@jiumaru-ui/core/focus.css';
import { Select as Base } from '@base-ui/react/select';
import type { ComponentProps } from 'react';
import { Arrow } from './arrow';
import { splitPositioner, type PositionerProps } from './positioner';
import { Scroller } from './scroll-area';
import { cx } from './cx';

export const Select = Base.Root;
export const SelectGroup = Base.Group;
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type SelectTriggerProps = Styled<Omit<ComponentProps<typeof Base.Trigger>, 'children'>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  placeholder?: string;
};

export function SelectTrigger({ rough, placeholder, className, ...props }: SelectTriggerProps) {
  return (
    <Base.Trigger {...props} data-rough={rough} className={cx('sk-input', 'sk-select', className)}>
      <Base.Value className="sk-select__value" placeholder={placeholder} />
      <Arrow />
    </Base.Trigger>
  );
}

export type SelectContentProps = Styled<ComponentProps<typeof Base.Popup>> &
  PositionerProps & { rough?: 1 | 2 | 3 };

export function SelectContent(all: SelectContentProps) {
  const [positioner, { rough, className, children, ...props }] = splitPositioner(all);
  return (
    <Base.Portal>
      <Base.Positioner
        alignItemWithTrigger={false}
        {...positioner}
        sideOffset={positioner.sideOffset ?? 10}
        className="sk-popup-positioner"
      >
        <Base.Popup
          {...props}
          data-rough={rough}
          className={cx('sk-card', 'sk-menu', 'sk-select__popup', className)}
        >
          <Scroller className="sk-select__list" tabIndex={undefined}>
            <Base.List>{children}</Base.List>
          </Scroller>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Item>>) {
  return (
    <Base.Item {...props} className={cx('sk-menu__item', 'sk-select__item', className)}>
      <Base.ItemText>{children}</Base.ItemText>
      <Base.ItemIndicator className="sk-menu__tick" />
    </Base.Item>
  );
}

export function SelectLabel({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.GroupLabel>>) {
  return <Base.GroupLabel {...props} className={cx('sk-menu__label', className)} />;
}
