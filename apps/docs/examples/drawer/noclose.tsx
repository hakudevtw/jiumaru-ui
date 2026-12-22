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
      <DrawerTrigger render={<Button />}>Open drawer</DrawerTrigger>
      <DrawerContent closeLabel="Close" showClose={false}>
        <DrawerTitle>Cart</DrawerTitle>
        <DrawerDescription>Drag down to close.</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
}
