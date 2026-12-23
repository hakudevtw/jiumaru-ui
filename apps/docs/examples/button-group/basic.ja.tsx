'use client';
import { Button, ButtonGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="メッセージ">
      <Button>返信</Button>
      <Button>転送</Button>
      <Button>アーカイブ</Button>
    </ButtonGroup>
  );
}
