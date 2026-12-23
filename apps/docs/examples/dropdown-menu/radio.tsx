'use client';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button />}>Sort</DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuRadioGroup defaultValue="date">
          <DropdownMenuRadioItem value="date">By date</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="name">By name</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
