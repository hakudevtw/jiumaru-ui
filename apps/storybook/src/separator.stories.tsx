import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Separator } from '@jiumaru-ui/react';

const meta = {
  title: 'Separator',
  component: Separator,
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'dashed', 'dotted'] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof Separator>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('separator')).toBeInTheDocument();
  },
};
export const Dashed: Story = { args: { variant: 'dashed' } };
export const Dotted: Story = { args: { variant: 'dotted' } };
export const Vertical: Story = { args: { orientation: 'vertical' } };
