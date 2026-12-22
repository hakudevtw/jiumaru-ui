'use client';
import { Button, Toaster, ToastProvider, useToast } from '@tegaki-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button
      onClick={() => toast.add({ type: 'success', title: 'Saved', description: 'Swipe to close.' })}
    >
      Show toast
    </Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeButton closeLabel="Close" />
    </ToastProvider>
  );
}
