'use client';
import { InboxIcon } from '@jiumaru-ui/icons';
import { Button, Empty } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Empty
      icon={<InboxIcon />}
      title="메시지가 없습니다"
      description="새 메시지는 여기에 표시됩니다"
    >
      <Button>새로고침</Button>
    </Empty>
  );
}
