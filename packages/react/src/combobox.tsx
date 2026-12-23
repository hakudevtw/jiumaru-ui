import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/arrow.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import '@jiumaru-ui/core/select.css';
import '@jiumaru-ui/core/combobox.css';
import '@jiumaru-ui/core/focus.css';
import { Combobox as Base } from '@base-ui/react/combobox';
import type { ComponentProps } from 'react';
import { Arrow } from './arrow';
import { splitPositioner, type PositionerProps } from './positioner';
import { Scroller } from './scroll-area';
import { cx } from './cx';

export const Combobox = Base.Root;
export const ComboboxGroup = Base.Group;
export const ComboboxCollection = Base.Collection;
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type ComboboxInputProps = Styled<ComponentProps<typeof Base.Input>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** The arrow that opens the list. Leave it out for a plain search box. */
  showTrigger?: boolean;
  /** Names the button that opens the list. */
  triggerLabel?: string;
};

export function ComboboxInput({
  rough,
  className,
  showTrigger = true,
  triggerLabel = 'Open',
  ...props
}: ComboboxInputProps) {
  return (
    <Base.InputGroup data-rough={rough} className={cx('sk-input', 'sk-combobox', className)}>
      <Base.Input {...props} className="sk-input__control" />
      {showTrigger && (
        <Base.Trigger className="sk-combobox__trigger" aria-label={triggerLabel}>
          <Arrow />
        </Base.Trigger>
      )}
    </Base.InputGroup>
  );
}

export type ComboboxContentProps = Styled<Omit<ComponentProps<typeof Base.Popup>, 'children'>> &
  PositionerProps & {
    /** Line roughness, how many strokes are drawn. Default 3. */
    rough?: 1 | 2 | 3;
    /** Shown when nothing matches. */
    emptyText?: string;
    children?: ComponentProps<typeof Base.List>['children'];
  };

export function ComboboxContent(all: ComboboxContentProps) {
  const [positioner, { rough, className, emptyText = 'No results', children, ...props }] =
    splitPositioner(all);
  return (
    <Base.Portal>
      <Base.Positioner
        {...positioner}
        sideOffset={positioner.sideOffset ?? 10}
        className="sk-popup-positioner"
      >
        <Base.Popup
          {...props}
          data-rough={rough}
          className={cx('sk-card', 'sk-menu', 'sk-select__popup', className)}
        >
          <Base.Empty className="sk-combobox__empty">{emptyText}</Base.Empty>
          <Scroller className="sk-select__list" tabIndex={undefined}>
            <Base.List>{children}</Base.List>
          </Scroller>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export function ComboboxItem({
  className,
  children,
  ...props
}: Styled<ComponentProps<typeof Base.Item>>) {
  return (
    <Base.Item {...props} className={cx('sk-menu__item', 'sk-select__item', className)}>
      {children}
      <Base.ItemIndicator className="sk-menu__tick" />
    </Base.Item>
  );
}

export function ComboboxLabel({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.GroupLabel>>) {
  return <Base.GroupLabel {...props} className={cx('sk-menu__label', className)} />;
}
