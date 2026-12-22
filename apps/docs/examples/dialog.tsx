'use client';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
      <DialogContent closeLabel="Close">
        <DialogTitle>Edit note</DialogTitle>
        <DialogDescription>Press × when you are done.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
