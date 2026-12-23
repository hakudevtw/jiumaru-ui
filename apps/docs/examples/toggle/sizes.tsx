'use client';
import { Toggle } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Toggle size="sm">Small</Toggle>
      <Toggle>Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  );
}
