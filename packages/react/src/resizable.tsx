'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/resizable.css';
import '@jiumaru-ui/core/focus.css';
import { ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { cx } from './cx';

/** Panels side by side, or stacked with `orientation="vertical"`. Give it a height. */
export function ResizablePanelGroup({ className, ...props }: ComponentProps<typeof Group>) {
  return (
    <Group
      // as wide as the box to hold, which is a little wider than the gap it stands in
      resizeTargetMinimumSize={{ coarse: 41, fine: 41 }}
      {...props}
      className={cx('sk-resizable', className)}
    />
  );
}

/** Sizes are percentages as text (`"30%"`) or pixels as numbers. */
export const ResizablePanel = Panel;

/** The line between two panels: drag it, or focus it and use the arrow keys. */
export function ResizableHandle({
  withHandle = true,
  className,
  ...props
}: ComponentProps<typeof Separator> & {
  /** The box in the middle, with an arrow each way it can be dragged. */
  withHandle?: boolean;
}) {
  return (
    <Separator {...props} className={cx('sk-resizable__handle', 'sk-framed', className)}>
      <span className="sk-resizable__line" aria-hidden="true" />
      {withHandle && (
        <span className="sk-resizable__grip" aria-hidden="true">
          <ChevronLeftIcon />
          <ChevronRightIcon />
        </span>
      )}
    </Separator>
  );
}
