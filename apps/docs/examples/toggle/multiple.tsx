'use client';
import { Toggle, ToggleGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <ToggleGroup aria-label="Style" multiple defaultValue={['bold']}>
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
    </ToggleGroup>
  );
}
