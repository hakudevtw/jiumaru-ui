'use client';
import { Button, ButtonGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="메시지">
      <Button>답장</Button>
      <Button>전달</Button>
      <Button variant="ghost">보관</Button>
    </ButtonGroup>
  );
}
