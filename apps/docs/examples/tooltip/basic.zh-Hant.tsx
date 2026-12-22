'use client';
import { SaveIcon } from '@tegaki-ui/icons';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="儲存" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent>存到雲端</TooltipContent>
    </Tooltip>
  );
}
