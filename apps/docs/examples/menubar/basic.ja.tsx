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
    <Menubar aria-label="エディター">
      {['ファイル', '編集'].map((name) => (
        <DropdownMenu key={name}>
          <MenubarTrigger>{name}</MenubarTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>新規作成</DropdownMenuItem>
            <DropdownMenuItem>複製</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Menubar>
  );
}
