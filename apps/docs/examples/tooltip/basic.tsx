'use client';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button />}>Save</TooltipTrigger>
      <TooltipContent>Save to the cloud</TooltipContent>
    </Tooltip>
  );
}
