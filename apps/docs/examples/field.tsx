'use client';
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Form,
  Input,
} from '@tegaki-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required placeholder="you@example.com" />
          <FieldDescription>Press send while empty to see the error.</FieldDescription>
          <FieldError match="valueMissing">Please enter your email.</FieldError>
          <FieldError match="typeMismatch">That is not an email address.</FieldError>
        </Field>
        <div>
          <Button type="submit">Send</Button>
        </div>
      </FieldGroup>
    </Form>
  );
}
