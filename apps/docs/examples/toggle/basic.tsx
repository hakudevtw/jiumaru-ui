'use client';
import { Toggle } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Toggle>Bold</Toggle>
      <Toggle defaultPressed>Italic</Toggle>
    </div>
  );
}
