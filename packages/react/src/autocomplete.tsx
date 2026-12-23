import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/dropdown-menu.css';
import '@jiumaru-ui/core/select.css';
import '@jiumaru-ui/core/combobox.css';
import '@jiumaru-ui/core/focus.css';
import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';
import { Scroller } from './scroll-area';
type Styled<T> = Omit<T, 'className'> & { className?: string };
import { cx } from './cx';

export const Autocomplete = Base.Root;

export type AutocompleteInputProps = Styled<ComponentProps<typeof Base.Input>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function AutocompleteInput({ rough, className, ...props }: AutocompleteInputProps) {
  return (
    <span className={cx('sk-input', className)} data-rough={rough}>
      <Base.Input {...props} className="sk-input__control" />
    </span>
  );
}

export type AutocompleteContentProps = Styled<Omit<ComponentProps<typeof Base.Popup>, 'children'>> &
  PositionerProps & {
    /** Line roughness, how many strokes are drawn. Default 3. */
    rough?: 1 | 2 | 3;
    /** Shown when nothing matches. */
    emptyText?: string;
    children?: ComponentProps<typeof Base.List>['children'];
  };

export function AutocompleteContent(all: AutocompleteContentProps) {
  const [positioner, { rough, className, emptyText = 'No suggestions', children, ...props }] =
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

export function AutocompleteItem({
  className,
  ...props
}: Styled<ComponentProps<typeof Base.Item>>) {
  return <Base.Item {...props} className={cx('sk-menu__item', 'sk-select__item', className)} />;
}
