'use client';
import { Button, Toggle, Toolbar, ToolbarButton, ToolbarSeparator } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="텍스트">
      <ToolbarButton render={<Toggle size="sm" />}>굵게</ToolbarButton>
      <ToolbarButton render={<Toggle size="sm" />}>기울임꼴</ToolbarButton>
      <ToolbarSeparator orientation="vertical" />
      <ToolbarButton render={<Button size="sm" />}>공유</ToolbarButton>
    </Toolbar>
  );
}
