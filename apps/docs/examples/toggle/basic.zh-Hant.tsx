'use client';
import { Toggle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Toggle>粗體</Toggle>
      <Toggle defaultPressed>斜體</Toggle>
    </div>
  );
}
