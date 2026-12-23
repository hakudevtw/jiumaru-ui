'use client';
import { Toggle, ToggleGroup, Toolbar, ToolbarButton, ToolbarSeparator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="文字">
      <ToggleGroup aria-label="樣式" multiple>
        <ToolbarButton render={<Toggle size="sm" value="bold" />}>粗體</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="italic" />}>斜體</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="underline" />}>底線</ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator orientation="vertical" />
      <ToggleGroup aria-label="對齊" defaultValue={['left']}>
        <ToolbarButton render={<Toggle size="sm" value="left" />}>靠左</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="center" />}>置中</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="right" />}>靠右</ToolbarButton>
      </ToggleGroup>
    </Toolbar>
  );
}
