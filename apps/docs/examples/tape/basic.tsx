'use client';
import { Card, CardTitle, Tape } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ padding: '20px 8px' }}>
      <Card style={{ position: 'relative', maxWidth: 260 }}>
        <Tape />
        <CardTitle>Taped</CardTitle>
      </Card>
    </div>
  );
}
