'use client';
import { SaveIcon } from '@jiumaru-ui/icons';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="Save" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent>Save to the cloud</TooltipContent>
    </Tooltip>
  );
}
