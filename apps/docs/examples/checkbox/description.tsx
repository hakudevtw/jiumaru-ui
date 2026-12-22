'use client';
import { Checkbox, Field, FieldContent, FieldDescription, FieldLabel } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Field orientation="horizontal">
      <Checkbox defaultChecked />
      <FieldContent>
        <FieldLabel>Newsletter</FieldLabel>
        <FieldDescription>Once a month. Unsubscribe any time.</FieldDescription>
      </FieldContent>
    </Field>
  );
}
