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
      <DrawerTrigger render={<Button />}>ドロワーを開く</DrawerTrigger>
      <DrawerContent closeLabel="閉じる">
        <DrawerTitle>カート</DrawerTitle>
        <DrawerDescription>下にドラッグして閉じます。</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
}
