'use client';
import { Button, ToastProvider, Toaster, useToast } from '@tegaki-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.add({ title: '已儲存', description: '滑動即可關閉。' })}>
      顯示通知
    </Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeLabel="關閉" />
    </ToastProvider>
  );
}
