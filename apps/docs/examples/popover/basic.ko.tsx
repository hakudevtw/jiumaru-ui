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
      <PopoverTrigger render={<Button />}>알림</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>알림</PopoverTitle>
        <PopoverDescription>새 소식이 없습니다.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
