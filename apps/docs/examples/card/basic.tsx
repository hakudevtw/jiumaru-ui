'use client';
import { Card, CardDescription, CardTitle } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ maxWidth: 340 }}>
      <CardTitle>Weekend market</CardTitle>
      <CardDescription>Saturday 2pm, at the east gate</CardDescription>
    </Card>
  );
}
