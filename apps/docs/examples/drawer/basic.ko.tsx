'use client';
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>서랍 열기</DrawerTrigger>
      <DrawerContent closeLabel="닫기">
        <DrawerTitle>장바구니</DrawerTitle>
        <DrawerDescription>아래로 끌어서 닫습니다.</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
}
