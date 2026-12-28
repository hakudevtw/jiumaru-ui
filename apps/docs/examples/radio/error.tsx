'use client';
import {
  Button,
  Field,
  FieldGroup,
  FieldError,
  FieldItem,
  FieldLegend,
  FieldSet,
  Form,
  Radio,
  RadioGroup,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="plan" render={<FieldSet />}>
          <FieldLegend>Plan</FieldLegend>
          <RadioGroup required>
            <FieldItem>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Radio value="free" /> Free
              </label>
            </FieldItem>
            <FieldItem>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Radio value="plus" /> Plus
              </label>
            </FieldItem>
          </RadioGroup>
          <FieldError match="valueMissing">Please pick a plan</FieldError>
        </Field>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit">Continue</Button>
        </div>
      </FieldGroup>
    </Form>
  );
}
