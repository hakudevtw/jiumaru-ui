'use client';
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Open order list</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerHeader>
          <DrawerTitle>Orders</DrawerTitle>
        </DrawerHeader>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Order no. {i + 1}</p>
        ))}
        <DrawerFooter>
          <DrawerClose render={<Button />}>Cancel</DrawerClose>
          <Button variant="primary">Save</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
