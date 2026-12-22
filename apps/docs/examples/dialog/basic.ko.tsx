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
      <DialogTrigger render={<Button />}>대화 상자 열기</DialogTrigger>
      <DialogContent closeLabel="닫기">
        <DialogTitle>메모 편집</DialogTitle>
        <DialogDescription>다 했으면 ×를 누르세요.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
