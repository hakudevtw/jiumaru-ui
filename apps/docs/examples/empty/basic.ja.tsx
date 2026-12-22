'use client';
import { InboxIcon } from '@tegaki-ui/icons';
import { Button, Empty } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Empty
      icon={<InboxIcon />}
      title="メッセージはありません"
      description="新しいメッセージはここに表示されます。"
    >
      <Button>更新</Button>
    </Empty>
  );
}
