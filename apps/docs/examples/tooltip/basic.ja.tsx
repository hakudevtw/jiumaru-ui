'use client';
import { SaveIcon } from '@tegaki-ui/icons';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="保存" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent>クラウドに保存</TooltipContent>
    </Tooltip>
  );
}
