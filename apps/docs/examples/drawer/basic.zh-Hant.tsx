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
      <DrawerTrigger render={<Button />}>打開抽屜</DrawerTrigger>
      <DrawerContent closeLabel="關閉">
        <DrawerTitle>購物車</DrawerTitle>
        <DrawerDescription>往下拖曳關閉。</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
}
