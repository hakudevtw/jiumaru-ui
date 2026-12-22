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
      <DialogTrigger render={<Button />}>打開對話框</DialogTrigger>
      <DialogContent closeLabel="關閉">
        <DialogTitle>編輯筆記</DialogTitle>
        <DialogDescription>完成後按 ×。</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
