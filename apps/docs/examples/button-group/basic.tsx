'use client';
import { Button, ButtonGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="Message">
      <Button>Reply</Button>
      <Button>Forward</Button>
      <Button>Archive</Button>
    </ButtonGroup>
  );
}
