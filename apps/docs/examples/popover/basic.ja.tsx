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
      <PopoverTrigger render={<Button />}>通知</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>通知</PopoverTitle>
        <PopoverDescription>新しいお知らせはありません。</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
