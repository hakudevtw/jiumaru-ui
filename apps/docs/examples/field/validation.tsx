'use client';
import { Button, Field, FieldError, FieldGroup, FieldLabel, Form, Input } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required placeholder="you@example.com" />
          <FieldError match="valueMissing">Please enter your email</FieldError>
          <FieldError match="typeMismatch">That is not an email address</FieldError>
        </Field>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit">Send</Button>
        </div>
      </FieldGroup>
    </Form>
  );
}
