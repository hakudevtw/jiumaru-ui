import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Input, Label } from '@tegaki-ui/react';

const meta = {
  title: 'Input',
  component: Input,
  args: { id: 'email', placeholder: 'you@example.com' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search'] },
    'aria-invalid': { control: 'boolean' },
  },
  render: (args) => (
    <div style={{ maxWidth: 340 }}>
      <Label htmlFor={args.id}>電子郵件</Label>
      <Input {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('電子郵件');
    await userEvent.type(input, 'a@b.tw');
    await expect(input).toHaveValue('a@b.tw');
  },
};
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: '不是信箱' } };
export const Disabled: Story = { args: { disabled: true } };
