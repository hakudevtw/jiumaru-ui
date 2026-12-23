'use client';
import { InboxIcon } from '@jiumaru-ui/icons';
import { Button, Empty } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Empty icon={<InboxIcon />} title="No messages" description="New ones will show up here">
      <Button>Refresh</Button>
    </Empty>
  );
}
