'use client';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Tooltip>
        <TooltipTrigger render={<Button />}>top</TooltipTrigger>
        <TooltipContent side="top">Save to the cloud</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button />}>right</TooltipTrigger>
        <TooltipContent side="right">Save to the cloud</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button />}>bottom</TooltipTrigger>
        <TooltipContent side="bottom">Save to the cloud</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button />}>left</TooltipTrigger>
        <TooltipContent side="left">Save to the cloud</TooltipContent>
      </Tooltip>
    </div>
  );
}
