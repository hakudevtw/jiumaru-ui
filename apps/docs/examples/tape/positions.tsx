'use client';
import { Card, CardTitle, Tape } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row taped">
      {(['top-left', 'top', 'top-right', 'bottom-left', 'bottom-right'] as const).map(
        (position) => (
          <Card key={position} style={{ position: 'relative' }}>
            <Tape position={position} />
            <CardTitle>{position}</CardTitle>
          </Card>
        ),
      )}
    </div>
  );
}
