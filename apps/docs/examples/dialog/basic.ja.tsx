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
      <DialogTrigger render={<Button />}>ダイアログを開く</DialogTrigger>
      <DialogContent closeLabel="閉じる">
        <DialogTitle>メモを編集</DialogTitle>
        <DialogDescription>終わったら × を押してください。</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
