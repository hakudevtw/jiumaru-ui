'use client';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Checkbox,
  Field,
  FieldGroup,
  FieldLabel,
  Form,
  Input,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ width: '100%', maxWidth: 360 }}>
      <CardTitle>Sign in</CardTitle>
      <Form onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <FieldGroup>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input type="email" placeholder="you@example.com" required />
            </Field>
            <Field name="password">
              <FieldLabel>Password</FieldLabel>
              <Input type="password" required />
            </Field>
            <label className="row" style={{ justifyContent: 'flex-start' }}>
              <Checkbox defaultChecked /> Remember me
            </label>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Create account</Button>
          <Button type="submit" variant="primary">
            Sign in
          </Button>
        </CardFooter>
      </Form>
    </Card>
  );
}
