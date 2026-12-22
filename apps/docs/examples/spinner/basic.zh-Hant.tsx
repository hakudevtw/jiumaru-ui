'use client';
import { Spinner } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Spinner />
      <Spinner style={{ fontSize: 28 }} />
    </div>
  );
}
