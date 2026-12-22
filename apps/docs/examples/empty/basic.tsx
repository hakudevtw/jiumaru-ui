'use client';
import { InboxIcon } from '@tegaki-ui/icons';
import { Button, Empty } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Empty icon={<InboxIcon />} title="No messages" description="New ones will show up here.">
      <Button>Refresh</Button>
    </Empty>
  );
}
