import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Label, Textarea } from '@jiumaru-ui/react';

const meta = {
  title: 'Textarea',
  component: Textarea,
  args: { id: 'bio' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    'aria-invalid': { control: 'boolean' },
    rows: { control: 'number' },
    maxLength: { control: 'number' },
  },
  render: (args) => (
    <div style={{ maxWidth: 340 }}>
      <Label htmlFor={args.id}>自我介紹</Label>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByLabelText('自我介紹');
    await userEvent.type(box, '第一行{enter}第二行');
    await expect(box).toHaveValue('第一行\n第二行');
  },
};
export const Long: Story = { args: { defaultValue: '一\n二\n三\n四\n五\n六' } };
