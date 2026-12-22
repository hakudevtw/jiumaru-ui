import type { Popover } from '@base-ui/react/popover';
import type { ComponentProps } from 'react';

export type PositionerProps = Pick<
  ComponentProps<typeof Popover.Positioner>,
  | 'side'
  | 'sideOffset'
  | 'align'
  | 'alignOffset'
  | 'collisionAvoidance'
  | 'collisionBoundary'
  | 'collisionPadding'
  | 'sticky'
  | 'anchor'
  | 'positionMethod'
>;

export function splitPositioner<T extends PositionerProps>({
  side,
  sideOffset,
  align,
  alignOffset,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  anchor,
  positionMethod,
  ...rest
}: T): [PositionerProps, Omit<T, keyof PositionerProps>] {
  return [
    {
      side,
      sideOffset,
      align,
      alignOffset,
      collisionAvoidance,
      collisionBoundary,
      collisionPadding,
      sticky,
      anchor,
      positionMethod,
    },
    rest,
  ];
}
