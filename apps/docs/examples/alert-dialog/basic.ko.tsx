'use client';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button />}>삭제</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>이 메모를 삭제할까요?</AlertDialogTitle>
        <AlertDialogDescription>삭제하면 되돌릴 수 없습니다.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>취소</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>삭제</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
