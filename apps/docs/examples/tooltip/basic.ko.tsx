'use client';
import { SaveIcon } from '@tegaki-ui/icons';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="저장" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent>클라우드에 저장</TooltipContent>
    </Tooltip>
  );
}
