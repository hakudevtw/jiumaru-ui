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
      <SheetTrigger render={<Button />}>Open sheet</SheetTrigger>
      <SheetContent side="right" closeLabel="Close">
        <DialogTitle>Cart</DialogTitle>
        <DialogDescription>Nothing here yet.</DialogDescription>
      </SheetContent>
    </Sheet>
  );
}
