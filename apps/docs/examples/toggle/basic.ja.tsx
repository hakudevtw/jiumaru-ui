'use client';
import { Toggle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Toggle>太字</Toggle>
      <Toggle defaultPressed>斜体</Toggle>
    </div>
  );
}
