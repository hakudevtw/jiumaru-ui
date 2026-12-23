import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/card.css';
import '@jiumaru-ui/core/popover.css';
import { PreviewCard as Base } from '@base-ui/react/preview-card';
import type { ComponentProps } from 'react';
import { splitPositioner, type PositionerProps } from './positioner';
import { cx } from './cx';

export const HoverCard = Base.Root;

/** Opens after 200ms, like the tooltip; Base UI's 600ms reads as if nothing happened. */
export function HoverCardTrigger({ delay = 200, ...props }: ComponentProps<typeof Base.Trigger>) {
  return <Base.Trigger {...props} delay={delay} />;
}

export type HoverCardContentProps = Omit<ComponentProps<typeof Base.Popup>, 'className'> &
  PositionerProps & {
    /** Line roughness, how many strokes are drawn. Default 3. */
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
          className={cx('sk-card', 'sk-popover', className)}
        />
      </Base.Positioner>
    </Base.Portal>
  );
}
