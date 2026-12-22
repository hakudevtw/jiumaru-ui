'use client';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  DropdownMenuItem,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        style={{ display: 'inline-block', padding: '24px 40px', border: '1px dashed' }}
      >
        여기를 오른쪽 클릭
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem>이름 바꾸기</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">삭제</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
