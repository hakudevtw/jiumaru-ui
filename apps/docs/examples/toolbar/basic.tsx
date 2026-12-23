'use client';
import { Toggle, ToggleGroup, Toolbar, ToolbarButton, ToolbarSeparator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="Text">
      <ToggleGroup aria-label="Style" multiple>
        <ToolbarButton render={<Toggle size="sm" value="bold" />}>Bold</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="italic" />}>Italic</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="underline" />}>Underline</ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator orientation="vertical" />
      <ToggleGroup aria-label="Alignment" defaultValue={['left']}>
        <ToolbarButton render={<Toggle size="sm" value="left" />}>Left</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="center" />}>Center</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="right" />}>Right</ToolbarButton>
      </ToggleGroup>
    </Toolbar>
  );
}
