'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  Menubar,
  MenubarTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Menubar aria-label="Editor">
      {['File', 'Edit'].map((name) => (
        <DropdownMenu key={name}>
          <MenubarTrigger>{name}</MenubarTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>New</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Menubar>
  );
}
