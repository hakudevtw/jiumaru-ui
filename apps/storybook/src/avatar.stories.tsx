import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Avatar } from '@jiumaru-ui/react';

const meta = {
  title: 'Avatar',
  component: Avatar,
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    alt: { control: 'text' },
    src: { control: 'text' },
  },
  args: { alt: '小明' },
} satisfies Meta<typeof Avatar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: '小明' })).toBeVisible();
    await expect(canvas.getByText('小')).toBeVisible();
  },
};
