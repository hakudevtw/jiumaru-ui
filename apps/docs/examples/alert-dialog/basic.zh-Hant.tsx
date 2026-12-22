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
      <AlertDialogTrigger render={<Button />}>刪除</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>要刪除這則筆記嗎？</AlertDialogTitle>
        <AlertDialogDescription>刪除後無法復原。</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>取消</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>刪除</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
