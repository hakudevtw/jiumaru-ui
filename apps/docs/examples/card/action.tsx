'use client';
import { Button, Card, CardDescription, CardTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Card style={{ maxWidth: 340 }}>
      <CardTitle>Weekend market</CardTitle>
      <CardDescription>Saturday 2pm, at the east gate.</CardDescription>
      <Button size="sm">Join</Button>
    </Card>
  );
}
