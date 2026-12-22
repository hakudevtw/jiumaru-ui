import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/card.css';
import '@tegaki-ui/core/popover.css';
import { PreviewCard as Base } from '@base-ui/react/preview-card';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';

export const HoverCard = Base.Root;
export const HoverCardTrigger = Base.Trigger;

export type HoverCardContentProps = Omit<ComponentProps<typeof Base.Popup>, 'className'> &
  PositionerProps & {
    rough?: 1 | 2 | 3;
    className?: string;
  };

export function HoverCardContent({ sideOffset = 8, ...all }: HoverCardContentProps) {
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
