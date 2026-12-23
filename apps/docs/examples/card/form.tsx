'use client';
import {
  Button,
  Card,
  CardDescription,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Form,
  Input,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ maxWidth: 340 }}>
      <CardTitle>Sign in</CardTitle>
      <CardDescription>Use the email you booked with</CardDescription>
      <Form onSubmit={(e) => e.preventDefault()}>
        <FieldGroup>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="you@example.com" />
          </Field>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <Input type="password" />
          </Field>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="primary">
              Sign in
            </Button>
          </div>
        </FieldGroup>
      </Form>
    </Card>
  );
}
