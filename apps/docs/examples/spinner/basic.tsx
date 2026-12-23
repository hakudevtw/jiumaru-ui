'use client';
import { Spinner } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Spinner label="Loading" />
      <Spinner label="Loading" style={{ fontSize: 28 }} />
    </div>
  );
}
