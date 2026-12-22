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
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DialogContent showClose={false}>
        <DialogTitle>Heads up</DialogTitle>
        <DialogDescription>Press Escape or click outside to close.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
