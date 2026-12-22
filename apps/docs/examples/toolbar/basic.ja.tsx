'use client';
import { Button, Toggle, Toolbar, ToolbarButton, ToolbarSeparator } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="テキスト">
      <ToolbarButton render={<Toggle size="sm" />}>太字</ToolbarButton>
      <ToolbarButton render={<Toggle size="sm" />}>斜体</ToolbarButton>
      <ToolbarSeparator orientation="vertical" />
      <ToolbarButton render={<Button size="sm" />}>共有</ToolbarButton>
    </Toolbar>
  );
}
