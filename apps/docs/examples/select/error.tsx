'use client';
import {
  Button,
  Field,
  FieldGroup,
  FieldDescription,
  FieldError,
  FieldLabel,
  Form,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 240 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="fruit">
          <FieldLabel>Fruit</FieldLabel>
          <Select required>
            <SelectTrigger placeholder="Pick a fruit" />
            <SelectContent>
              <SelectItem value="Apple">Apple</SelectItem>
              <SelectItem value="Banana">Banana</SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>Added to your weekly box</FieldDescription>
          <FieldError match="valueMissing">Please pick a fruit</FieldError>
        </Field>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit">Save</Button>
        </div>
      </FieldGroup>
    </Form>
  );
}
