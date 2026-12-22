'use client';
import { Button, ToastProvider, Toaster, useToast } from '@tegaki-ui/react';

function Show() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.add({ title: '저장했습니다', description: '밀어서 닫으세요.' })}>
      알림 보기
    </Button>
  );
}

export default function Example() {
  return (
    <ToastProvider>
      <Show />
      <Toaster closeLabel="닫기" />
    </ToastProvider>
  );
}
