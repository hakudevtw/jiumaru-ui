'use client';
import { Toggle, ToggleGroup, Toolbar, ToolbarButton, ToolbarSeparator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Toolbar aria-label="텍스트">
      <ToggleGroup aria-label="스타일" multiple>
        <ToolbarButton render={<Toggle size="sm" value="bold" />}>굵게</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="italic" />}>기울임꼴</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="underline" />}>밑줄</ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator orientation="vertical" />
      <ToggleGroup aria-label="정렬" defaultValue={['left']}>
        <ToolbarButton render={<Toggle size="sm" value="left" />}>왼쪽</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="center" />}>가운데</ToolbarButton>
        <ToolbarButton render={<Toggle size="sm" value="right" />}>오른쪽</ToolbarButton>
      </ToggleGroup>
    </Toolbar>
  );
}
