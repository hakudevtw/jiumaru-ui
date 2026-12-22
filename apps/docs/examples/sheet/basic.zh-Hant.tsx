'use client';
import {
  Button,
  DialogDescription,
  DialogTitle,
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>打開側邊欄</SheetTrigger>
      <SheetContent closeLabel="關閉">
        <DialogTitle>購物車</DialogTitle>
        <DialogDescription>目前沒有東西。</DialogDescription>
      </SheetContent>
    </Sheet>
  );
}
