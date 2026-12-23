'use client';
import { Card, CardTitle, Tape } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row taped">
      {([1, 2, 3] as const).map((variant) => (
        <Card key={variant} style={{ position: 'relative' }}>
          <Tape variant={variant} />
          <CardTitle>Tape {variant}</CardTitle>
        </Card>
      ))}
    </div>
  );
}
