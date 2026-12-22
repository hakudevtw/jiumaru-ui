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
        在這裡按右鍵
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem>重新命名</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">刪除</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
