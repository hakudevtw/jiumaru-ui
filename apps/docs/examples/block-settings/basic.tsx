'use client';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Separator,
  Switch,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ width: '100%', maxWidth: 360 }}>
      <CardTitle>Account settings</CardTitle>
      <CardContent>
        <FieldGroup>
          <Field name="display-name">
            <FieldLabel>Display name</FieldLabel>
            <Input defaultValue="Maomaru" />
          </Field>
          <Separator />
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch defaultChecked /> Email notifications
          </label>
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch /> Weekly summary
          </label>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button variant="primary">Save</Button>
      </CardFooter>
    </Card>
  );
}
