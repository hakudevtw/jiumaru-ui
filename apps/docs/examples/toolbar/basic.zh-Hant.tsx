'use client';
import { Button, Toggle, Toolbar, ToolbarButton, ToolbarSeparator } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="文字">
      <ToolbarButton render={<Toggle size="sm" />}>粗體</ToolbarButton>
      <ToolbarButton render={<Toggle size="sm" />}>斜體</ToolbarButton>
      <ToolbarSeparator orientation="vertical" />
      <ToolbarButton render={<Button size="sm" />}>分享</ToolbarButton>
    </Toolbar>
  );
}
