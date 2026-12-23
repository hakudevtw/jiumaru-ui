'use client';
import { InboxIcon } from '@jiumaru-ui/icons';
import { Button, Empty } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Empty
      icon={<InboxIcon />}
      title="メッセージはありません"
      description="新しいメッセージはここに表示されます"
    >
      <Button>更新</Button>
    </Empty>
  );
}
