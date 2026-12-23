'use client';
import {
  Button,
  DialogTitle,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Open order list</SheetTrigger>
      <SheetContent closeLabel="Close">
        <SheetHeader>
          <DialogTitle>Orders</DialogTitle>
        </SheetHeader>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Order no. {i + 1}</p>
        ))}
        <SheetFooter>
          <SheetClose render={<Button />}>Cancel</SheetClose>
          <Button variant="primary">Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
