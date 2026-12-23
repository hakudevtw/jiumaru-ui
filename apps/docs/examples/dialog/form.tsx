'use client';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Input,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Rename</DialogTrigger>
      <DialogContent closeLabel="Close">
        <DialogTitle>Rename note</DialogTitle>
        <DialogDescription>Give it a short name</DialogDescription>
        <Input aria-label="Name" defaultValue="Shopping" />
        <DialogFooter>
          <DialogClose render={<Button variant="primary" />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
