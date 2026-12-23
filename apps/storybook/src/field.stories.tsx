import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Form,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Textarea,
} from '@jiumaru-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  disabled: boolean;
  validationMode: 'onSubmit' | 'onBlur' | 'onChange';
  onSubmit: (values: Record<string, unknown>) => void;
};

const fruits = [
  { value: 'apple', label: '蘋果' },
  { value: 'banana', label: '香蕉' },
];

const meta = {
  title: 'Field',
  args: { rough: 3, disabled: false, validationMode: 'onSubmit', onSubmit: fn() },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    validationMode: { control: 'inline-radio', options: ['onSubmit', 'onBlur', 'onChange'] },
  },
  render: ({ rough, disabled, validationMode, onSubmit }) => (
    <Form validationMode={validationMode} onFormSubmit={onSubmit} style={{ maxWidth: 360 }}>
      <FieldGroup style={{ padding: 16 }}>
        <Field name="email" disabled={disabled}>
          <FieldLabel>電子郵件</FieldLabel>
          <Input rough={rough} type="email" required placeholder="you@example.com" />
          <FieldDescription>只用來寄訂單通知。</FieldDescription>
          <FieldError match="valueMissing">請填電子郵件。</FieldError>
          <FieldError match="typeMismatch">電子郵件的格式不對。</FieldError>
        </Field>
        <Field name="note" disabled={disabled}>
          <FieldLabel>備註</FieldLabel>
          <Textarea rough={rough} required />
          <FieldError match="valueMissing">寫一點備註。</FieldError>
        </Field>
        <Field name="fruit" disabled={disabled}>
          <FieldLabel>水果</FieldLabel>
          <Select items={fruits} required>
            <SelectTrigger rough={rough} placeholder="選一種水果" />
            <SelectContent rough={rough}>
              {fruits.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError match="valueMissing">請選一種水果。</FieldError>
        </Field>
        <FieldSet>
          <FieldLegend>取貨方式</FieldLegend>
          <Field name="pickup" disabled={disabled}>
            <RadioGroup rough={rough} defaultValue="store">
              {[
                ['store', '門市取貨'],
                ['home', '宅配到府'],
              ].map(([value, label]) => (
                <label key={value} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Radio value={value} />
                  {label}
                </label>
              ))}
            </RadioGroup>
          </Field>
        </FieldSet>
        <Field name="agree" orientation="horizontal" disabled={disabled}>
          <Checkbox rough={rough} required />
          <FieldContent>
            <FieldLabel>我同意退貨規則</FieldLabel>
            <FieldError match="valueMissing">要勾選才能送出。</FieldError>
          </FieldContent>
        </Field>
        <Button type="submit" rough={rough}>
          送出
        </Button>
      </FieldGroup>
    </Form>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Validation: Story = {
  play: async ({ canvas, args }) => {
    const email = canvas.getByRole('textbox', { name: '電子郵件' });
    const submit = canvas.getByRole('button', { name: '送出' });
    await userEvent.click(submit);
    for (const message of ['請填電子郵件。', '寫一點備註。', '請選一種水果。', '要勾選才能送出。'])
      await expect(await canvas.findByText(message)).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
    // the message is read out with the field
    await expect(email).toHaveAccessibleDescription(/請填電子郵件。/);
    // and every kind of control takes the red frame
    const red = 'oklch(0.5402 0.1922 26.81)';
    const frame = (el: Element, pseudo: string) => getComputedStyle(el, pseudo).backgroundColor;
    await expect(frame(email.parentElement!, '::before')).toBe(red);
    await expect(frame(canvas.getByRole('combobox'), '::before')).toBe(red);
    await expect(frame(canvas.getByRole('checkbox'), '::after')).toBe(red);

    await userEvent.type(email, 'a@b.tw');
    await userEvent.type(canvas.getByRole('textbox', { name: '備註' }), '下午到');
    await userEvent.click(canvas.getByRole('combobox'));
    await userEvent.click(await screen.findByRole('option', { name: '香蕉' }));
    await userEvent.click(canvas.getByRole('checkbox'));
    await waitFor(() => expect(canvas.queryByText('請填電子郵件。')).toBeNull());
    await userEvent.click(submit);
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledOnce());
  },
};

export const ServerError: Story = {
  render: () => (
    <Form errors={{ account: '這個帳號已經有人用了。' }} style={{ maxWidth: 360, padding: 16 }}>
      <Field name="account">
        <FieldLabel>帳號</FieldLabel>
        <Input defaultValue="ming" />
        <FieldError />
      </Field>
    </Form>
  ),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('這個帳號已經有人用了。')).toBeVisible();
  },
};
