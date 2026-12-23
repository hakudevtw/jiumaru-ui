import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Badge } from '@jiumaru-ui/react';

const meta = {
  title: 'Badge',
  component: Badge,
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'outline', 'destructive'],
    },
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    children: { control: 'text' },
  },
  args: { children: '新品' },
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('新品')).toBeVisible();
  },
};
