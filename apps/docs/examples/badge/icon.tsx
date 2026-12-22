'use client';
import { CheckIcon, ClockIcon } from '@tegaki-ui/icons';
import { Badge } from '@tegaki-ui/react';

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
