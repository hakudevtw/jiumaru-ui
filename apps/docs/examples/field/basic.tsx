'use client';
import { Field, FieldDescription, FieldGroup, FieldLabel, Form, Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@example.com" />
          <FieldDescription>We only use it for receipts.</FieldDescription>
        </Field>
      </FieldGroup>
    </Form>
  );
}
