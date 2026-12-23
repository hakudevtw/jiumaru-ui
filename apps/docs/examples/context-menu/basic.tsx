'use client';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  DropdownMenuItem,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        style={{ display: 'inline-block', padding: '24px 40px', border: '1px dashed' }}
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
