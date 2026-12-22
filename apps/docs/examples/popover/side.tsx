'use client';
import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Popover>
        <PopoverTrigger render={<Button />}>top</PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>Nothing new.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button />}>right</PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>Nothing new.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button />}>bottom</PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>Nothing new.</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}
