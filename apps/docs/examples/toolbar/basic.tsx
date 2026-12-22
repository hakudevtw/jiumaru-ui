'use client';
import { Button, Toggle, Toolbar, ToolbarButton, ToolbarSeparator } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="Text">
      <ToolbarButton render={<Toggle size="sm" />}>Bold</ToolbarButton>
      <ToolbarButton render={<Toggle size="sm" />}>Italic</ToolbarButton>
      <ToolbarSeparator orientation="vertical" />
      <ToolbarButton render={<Button size="sm" />}>Share</ToolbarButton>
    </Toolbar>
  );
}
