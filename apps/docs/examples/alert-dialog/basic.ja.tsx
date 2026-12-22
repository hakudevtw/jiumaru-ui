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
      <AlertDialogTrigger render={<Button />}>削除</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>このメモを削除しますか？</AlertDialogTitle>
        <AlertDialogDescription>元に戻せません。</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>キャンセル</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>削除</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
