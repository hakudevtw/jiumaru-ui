'use client';
import { Field, FieldDescription, FieldGroup, FieldLabel, Form, Input } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@example.com" />
          <FieldDescription>We only use it for receipts</FieldDescription>
        </Field>
      </FieldGroup>
    </Form>
  );
}
