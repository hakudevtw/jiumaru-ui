'use client';
import { Card, CardTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Card rough={1}>
        <CardTitle>Rough 1</CardTitle>
      </Card>
      <Card rough={2}>
        <CardTitle>Rough 2</CardTitle>
      </Card>
      <Card rough={3}>
        <CardTitle>Rough 3</CardTitle>
      </Card>
    </div>
  );
}
