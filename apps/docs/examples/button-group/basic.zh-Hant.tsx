'use client';
import { Button, ButtonGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="訊息">
      <Button>回覆</Button>
      <Button>轉寄</Button>
      <Button variant="ghost">封存</Button>
    </ButtonGroup>
  );
}
