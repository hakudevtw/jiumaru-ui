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
      <SheetTrigger render={<Button />}>シートを開く</SheetTrigger>
      <SheetContent closeLabel="閉じる">
        <DialogTitle>カート</DialogTitle>
        <DialogDescription>まだ何もありません。</DialogDescription>
      </SheetContent>
    </Sheet>
  );
}
