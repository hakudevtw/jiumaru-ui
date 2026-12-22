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
      <SheetTrigger render={<Button />}>시트 열기</SheetTrigger>
      <SheetContent closeLabel="닫기">
        <DialogTitle>장바구니</DialogTitle>
        <DialogDescription>아직 아무것도 없습니다.</DialogDescription>
      </SheetContent>
    </Sheet>
  );
}
