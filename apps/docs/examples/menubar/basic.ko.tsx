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
    <Menubar aria-label="편집기">
      {['파일', '편집'].map((name) => (
        <DropdownMenu key={name}>
          <MenubarTrigger>{name}</MenubarTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>새로 만들기</DropdownMenuItem>
            <DropdownMenuItem>복제</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </Menubar>
  );
}
