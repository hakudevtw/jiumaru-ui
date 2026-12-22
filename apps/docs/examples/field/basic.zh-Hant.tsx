'use client';
import { Field, FieldDescription, FieldGroup, FieldLabel, Form, Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>電子郵件</FieldLabel>
          <Input type="email" placeholder="you@example.com" />
          <FieldDescription>只用來寄收據。</FieldDescription>
        </Field>
      </FieldGroup>
    </Form>
  );
}
