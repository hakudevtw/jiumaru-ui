'use client';
import { Button, ButtonGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="Message">
      <Button>Reply</Button>
      <Button>Forward</Button>
      <Button variant="ghost">Archive</Button>
    </ButtonGroup>
  );
}
