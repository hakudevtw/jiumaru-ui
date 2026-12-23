'use client';
import { Spinner } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Spinner label="読み込み中" />
      <Spinner label="読み込み中" style={{ fontSize: 28 }} />
    </div>
  );
}
