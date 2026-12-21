import { Tooltip as Base } from '@base-ui/react/tooltip';
import type { ComponentProps } from 'react';

export const TooltipProvider = Base.Provider;
export const Tooltip = Base.Root;
export const TooltipTrigger = Base.Trigger;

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
        <Base.Popup
          {...props}
          data-rough={rough}
          className={['sk-tooltip', className].filter(Boolean).join(' ')}
        >
          {children}
          <Base.Arrow className="sk-tooltip__arrow" />
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
