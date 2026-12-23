import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/popover.css';
import { Popover as Base } from '@base-ui/react/popover';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';
import { cx } from './cx';

export const Popover = Base.Root;
export const PopoverTrigger = Base.Trigger;
export const PopoverClose = Base.Close;

export type PopoverContentProps = Omit<ComponentProps<typeof Base.Popup>, 'className'> &
  PositionerProps & {
    /** Line roughness, how many strokes are drawn. Default 3. */
    rough?: 1 | 2 | 3;
    className?: string;
  };

export function PopoverContent({ sideOffset = 8, ...all }: PopoverContentProps) {
  const [positioner, { rough, className, ...props }] = splitPositioner({ sideOffset, ...all });
  return (
    <Base.Portal>
      <Base.Positioner {...positioner} className="sk-popup-positioner">
        <Base.Popup
          {...props}
          data-rough={rough}
          className={cx('sk-card', 'sk-popover', className)}
        />
      </Base.Positioner>
    </Base.Portal>
  );
}

export function PopoverTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof Base.Title>, 'className'> & { className?: string }) {
  return <Base.Title {...props} className={cx('sk-card__title', className)} />;
}

export function PopoverDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof Base.Description>, 'className'> & { className?: string }) {
  return <Base.Description {...props} className={cx('sk-card__description', className)} />;
}
