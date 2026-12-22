'use client';
import { InboxIcon } from '@tegaki-ui/icons';
import { Button, Empty } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Empty icon={<InboxIcon />} title="沒有訊息" description="新訊息會出現在這裡。">
      <Button>重新整理</Button>
    </Empty>
  );
}
