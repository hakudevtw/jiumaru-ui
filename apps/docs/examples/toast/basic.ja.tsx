'use client';
import { Button, ToastProvider, Toaster, useToast } from '@tegaki-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button
      onClick={() => toast.add({ title: '保存しました', description: 'スワイプで閉じます。' })}
    >
      通知を表示
    </Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeLabel="閉じる" />
    </ToastProvider>
  );
}
