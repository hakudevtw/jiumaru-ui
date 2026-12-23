import * as regular from '@jiumaru-ui/icons';
import * as thick from '@jiumaru-ui/icons/thick';
import * as thin from '@jiumaru-ui/icons/thin';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const WEIGHTS = { thin, regular, thick };

type Args = { weight: keyof typeof WEIGHTS; size: number; color: string };

export default {
  title: 'Icons',
  argTypes: {
    weight: { control: 'inline-radio', options: Object.keys(WEIGHTS) },
    size: { control: { type: 'range', min: 12, max: 96 } },
    color: { control: 'color' },
  },
  args: { weight: 'regular', size: 32, color: '' },
  render: ({ weight, size, color }) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: size, color }}>
      {Object.entries(WEIGHTS[weight]).map(([name, Icon]) => (
        <Icon key={name} title={name} />
      ))}
    </div>
  ),
} satisfies Meta<Args>;

type Story = StoryObj<Args>;

export const All: Story = {};

export const FollowsTextSizeAndColor: Story = {
  args: { size: 40, color: 'rgb(198, 42, 41)' },
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll('svg');
    await expect(icons).toHaveLength(141);
    await expect(icons[0].getBoundingClientRect().width).toBe(40);
    await expect(icons[0].getBoundingClientRect().height).toBe(40);
    await expect(getComputedStyle(icons[0]).fill).toBe('rgb(198, 42, 41)');
  },
};
