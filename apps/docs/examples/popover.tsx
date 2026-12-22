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
    <Popover>
      <PopoverTrigger render={<Button />}>Notifications</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Notifications</PopoverTitle>
        <PopoverDescription>Nothing new.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
