import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent } from 'storybook/test';
import { Stepper, type StepperProps } from '@jiumaru-ui/react';

const steps = [
  { title: '購物車', description: '三樣東西' },
  { title: '地址' },
  { title: '付款' },
  { title: '完成' },
];

const meta = {
  title: 'Stepper',
  component: Stepper,
  argTypes: {
    value: { control: { type: 'number', min: 0, max: 4 } },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    rough: { control: 'inline-radio', options: [1, 2, 3] },
  },
  args: { 'aria-label': '結帳', steps, value: 2, doneLabel: '完成' },
} satisfies Meta<StepperProps>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole('listitem');
    await expect(items[2]).toHaveAttribute('aria-current', 'step');
    await expect(canvas.getByRole('img', { name: '1 完成' })).toBeInTheDocument();
    await expect(canvas.queryByRole('button')).toBeNull();
  },
};

export const Vertical: Story = { args: { orientation: 'vertical' } };

function GoBack(args: StepperProps) {
  const [value, setValue] = useState(args.value);
  return <Stepper {...args} value={value} onValueChange={setValue} />;
}

export const Back: Story = {
  render: (args) => <GoBack {...args} />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '1 完成' }));
    await expect(canvas.getAllByRole('listitem')[0]).toHaveAttribute('aria-current', 'step');
    await expect(canvas.queryByRole('button')).toBeNull();
  },
};

export const Roughness: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 32 }}>
      <Stepper {...args} rough={1} />
      <Stepper {...args} rough={2} />
      <Stepper {...args} rough={3} />
    </div>
  ),
};
