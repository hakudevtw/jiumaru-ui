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
    <Menubar aria-label="編輯器">
      {['檔案', '編輯'].map((name) => (
        <DropdownMenu key={name}>
          <MenubarTrigger>{name}</MenubarTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>新增</DropdownMenuItem>
            <DropdownMenuItem>複製一份</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Menubar>
  );
}
