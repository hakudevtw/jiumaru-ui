'use client';
import { Button, ToastProvider, Toaster, useToast } from '@jiumaru-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button
      onClick={() => {
        const id = toast.add({
          title: 'Note archived',
          actionProps: {
            children: 'Undo',
            // the action does not close its toast, so it could be pressed again and again
            onClick: () => {
              toast.close(id);
              toast.add({ title: 'Restored' });
            },
          },
        });
      }}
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
