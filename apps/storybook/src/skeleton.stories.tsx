import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Skeleton } from '@jiumaru-ui/react';

type Args = { lines: number; avatar: boolean; height: number };

const meta = {
  title: 'Skeleton',
  argTypes: {
    lines: { control: { type: 'range', min: 1, max: 6 } },
    avatar: { control: 'boolean' },
    height: { control: { type: 'range', min: 8, max: 40 } },
  },
  args: { lines: 2, avatar: true, height: 14 },
  render: ({ lines, avatar, height }) => (
    <div role="status" aria-label="載入中" style={{ display: 'flex', gap: 14, maxWidth: 320 }}>
      {avatar && <Skeleton shape="circle" />}
      <div style={{ display: 'grid', flex: 1, alignContent: 'center', gap: 12 }}>
        {Array.from({ length: lines }, (_, i) => (
          <Skeleton key={i} style={{ height, width: i === lines - 1 ? '55%' : '80%' }} />
        ))}
      </div>
    </div>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const shapes = canvas.getByRole('status').querySelectorAll('.sk-skeleton');
    await expect(shapes).toHaveLength(3);
    for (const shape of shapes) await expect(getComputedStyle(shape).maskImage).toContain('url(');
  },
};
