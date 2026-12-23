'use client';
import { CheckIcon, ClockIcon } from '@jiumaru-ui/icons';
import { Badge } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Badge variant="secondary">
        <CheckIcon /> Paid
      </Badge>
      <Badge variant="outline">
        <ClockIcon /> Waiting
      </Badge>
    </div>
  );
}
