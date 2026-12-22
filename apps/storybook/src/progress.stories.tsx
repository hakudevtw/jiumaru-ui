import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Progress } from '@tegaki-ui/react';

const meta = {
  title: 'Progress',
  component: Progress,
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    value: { control: 'number' },
    min: { control: 'number' },
    max: { control: 'number' },
  },
  args: { value: 60, min: 0, max: 100, 'aria-label': '上傳進度' },
  render: (args) => <Progress {...args} style={{ maxWidth: 420 }} />,
} satisfies Meta<typeof Progress>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: '上傳進度' })).toHaveAttribute(
      'aria-valuenow',
      '60',
    );
  },
};
export const Indeterminate: Story = { args: { value: null } };
