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
        ここで右クリック
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem>名前を変更</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">削除</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
