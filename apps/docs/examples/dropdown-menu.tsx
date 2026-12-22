'use client';
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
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
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuCheckboxItem defaultChecked>Show prices</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
