'use client';
import { Toggle, ToggleGroup, Toolbar, ToolbarButton, ToolbarSeparator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="テキスト">
      <ToggleGroup aria-label="スタイル" multiple>
        <ToolbarButton render={<Toggle size="sm" value="bold" />}>太字</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="italic" />}>斜体</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="underline" />}>下線</ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator orientation="vertical" />
      <ToggleGroup aria-label="文字揃え" defaultValue={['left']}>
        <ToolbarButton render={<Toggle size="sm" value="left" />}>左揃え</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="center" />}>中央揃え</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="right" />}>右揃え</ToolbarButton>
      </ToggleGroup>
    </Toolbar>
  );
}
