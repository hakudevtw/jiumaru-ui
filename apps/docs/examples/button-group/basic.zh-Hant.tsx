'use client';
import { Button, ButtonGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="訊息">
      <Button>回覆</Button>
      <Button>轉寄</Button>
      <Button>封存</Button>
    </ButtonGroup>
  );
}
