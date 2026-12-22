'use client';
import { Button, ButtonGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <ButtonGroup aria-label="メッセージ">
      <Button>返信</Button>
      <Button>転送</Button>
      <Button variant="ghost">アーカイブ</Button>
    </ButtonGroup>
  );
}
