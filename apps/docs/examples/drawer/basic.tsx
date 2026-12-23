'use client';
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Open drawer</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerTitle>Cart</DrawerTitle>
        <DrawerDescription>Drag down to close</DrawerDescription>
      </DrawerContent>
    </Drawer>
  );
}
