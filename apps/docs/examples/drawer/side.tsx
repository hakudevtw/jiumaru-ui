'use client';
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@tegaki-ui/react';

const sides = [
  ['down', 'Bottom'],
  ['up', 'Top'],
  ['left', 'Left'],
  ['right', 'Right'],
] as const;

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {sides.map(([direction, name]) => (
        <Drawer key={direction} swipeDirection={direction}>
          <DrawerTrigger render={<Button />}>{name}</DrawerTrigger>
          <DrawerContent closeLabel="Close">
            <DrawerTitle>{name}</DrawerTitle>
            <DrawerDescription>Drag it back to close.</DrawerDescription>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
