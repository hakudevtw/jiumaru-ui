'use client';
import {
  Button,
  DialogDescription,
  DialogTitle,
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Open from the left</SheetTrigger>
      <SheetContent side="left" closeLabel="Close">
        <DialogTitle>Menu</DialogTitle>
        <DialogDescription>On the left side</DialogDescription>
      </SheetContent>
    </Sheet>
  );
}
