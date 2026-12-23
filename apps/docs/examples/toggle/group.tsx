'use client';
import { Toggle, ToggleGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ToggleGroup aria-label="Alignment" defaultValue={['center']}>
      <Toggle value="left">Left</Toggle>
      <Toggle value="center">Center</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  );
}
