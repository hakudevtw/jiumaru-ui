'use client';
import { CopyIcon, PencilIcon, Trash2Icon } from '@tegaki-ui/icons';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>
          <PencilIcon /> Rename
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
