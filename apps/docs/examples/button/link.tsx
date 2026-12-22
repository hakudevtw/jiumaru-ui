'use client';
import { Button } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Button nativeButton={false} render={<a href="#pricing" />}>
      See prices
    </Button>
  );
}
