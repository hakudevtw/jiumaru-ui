import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/popover.css';
import { Popover as Base } from '@base-ui/react/popover';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';

export const Popover = Base.Root;
export const PopoverTrigger = Base.Trigger;
export const PopoverClose = Base.Close;

export type PopoverContentProps = Omit<ComponentProps<typeof Base.Popup>, 'className'> &
  PositionerProps & {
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
          className={['sk-card', 'sk-popover', className].filter(Boolean).join(' ')}
        />
      </Base.Positioner>
    </Base.Portal>
  );
}

export function PopoverTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof Base.Title>, 'className'> & { className?: string }) {
  return (
    <Base.Title {...props} className={['sk-card__title', className].filter(Boolean).join(' ')} />
  );
}

export function PopoverDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof Base.Description>, 'className'> & { className?: string }) {
  return (
    <Base.Description
      {...props}
      className={['sk-card__description', className].filter(Boolean).join(' ')}
    />
  );
}
