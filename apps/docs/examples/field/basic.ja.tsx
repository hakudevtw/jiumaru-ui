'use client';
import { Field, FieldDescription, FieldGroup, FieldLabel, Form, Input } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>メールアドレス</FieldLabel>
          <Input type="email" placeholder="you@example.com" />
          <FieldDescription>領収書の送付にのみ使います</FieldDescription>
        </Field>
      </FieldGroup>
    </Form>
  );
}
