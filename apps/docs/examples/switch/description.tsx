'use client';
import { Field, FieldContent, FieldDescription, FieldLabel, Switch } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Field orientation="horizontal" style={{ maxWidth: 340 }}>
      <FieldContent>
        <FieldLabel>Airplane mode</FieldLabel>
        <FieldDescription>Turns off all connections.</FieldDescription>
      </FieldContent>
      <Switch />
    </Field>
  );
}
