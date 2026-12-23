'use client';
import { Button, ToastProvider, Toaster, useToast } from '@jiumaru-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.add({ type: 'success', title: 'Saved' })}>Show success</Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeLabel="Close" rich />
    </ToastProvider>
  );
}
