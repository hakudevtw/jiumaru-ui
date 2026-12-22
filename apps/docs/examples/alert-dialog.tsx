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
      <AlertDialogTrigger render={<Button />}>Delete</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete this note?</AlertDialogTitle>
        <AlertDialogDescription>You cannot get it back.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>Cancel</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>Delete</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
