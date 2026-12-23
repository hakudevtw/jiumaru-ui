import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/tooltip.css';
import { Tooltip as Base } from '@base-ui/react/tooltip';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export const TooltipProvider = Base.Provider;
export const Tooltip = Base.Root;

/** Opens after 200ms; Base UI's 600ms reads as if nothing happened. */
export function TooltipTrigger({ delay = 200, ...props }: ComponentProps<typeof Base.Trigger>) {
  return <Base.Trigger {...props} delay={delay} />;
}

type PositionerProps = Pick<
  ComponentProps<typeof Base.Positioner>,
  | 'side'
  | 'sideOffset'
  | 'align'
  | 'alignOffset'
  | 'collisionAvoidance'
  | 'collisionBoundary'
  | 'collisionPadding'
  | 'arrowPadding'
  | 'sticky'
  | 'anchor'
  | 'positionMethod'
>;

export type TooltipContentProps = Omit<ComponentProps<typeof Base.Popup>, 'className'> &
  PositionerProps & {
    /** Line roughness, how many strokes are drawn. Default 3. */
    rough?: 1 | 2 | 3;
    className?: string;
  };

export function TooltipContent({
  side = 'top',
  sideOffset = 12,
  align,
  alignOffset,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  arrowPadding,
  sticky,
  anchor,
  positionMethod,
  rough,
  className,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner
        {...{ side, sideOffset, align, alignOffset, collisionAvoidance, collisionBoundary }}
        {...{ collisionPadding, arrowPadding, sticky, anchor, positionMethod }}
        className="sk-tooltip-positioner"
      >
        <Base.Popup {...props} data-rough={rough} className={cx('sk-tooltip', className)}>
          {children}
          <Base.Arrow className="sk-tooltip__arrow" />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
