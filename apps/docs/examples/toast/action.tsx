'use client';
import { Button, ToastProvider, Toaster, useToast } from '@jiumaru-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.add({
          title: 'Note archived',
          actionProps: { children: 'Undo', onClick: () => toast.add({ title: 'Restored' }) },
        })
      }
    >
      Archive note
    </Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeLabel="Close" />
    </ToastProvider>
  );
}
