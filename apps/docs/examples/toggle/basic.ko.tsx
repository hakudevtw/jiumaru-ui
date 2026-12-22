'use client';
import { Toggle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Toggle>굵게</Toggle>
      <Toggle defaultPressed>기울임꼴</Toggle>
    </div>
  );
}
