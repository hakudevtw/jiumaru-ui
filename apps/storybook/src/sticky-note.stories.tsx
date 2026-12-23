import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { StickyNote, Tape } from '@jiumaru-ui/react';

const meta = {
  title: 'Sticky Note',
  component: StickyNote,
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  render: (args) => (
    <StickyNote {...args} style={{ marginTop: 24 }}>
      <Tape position="top" />
      <h3>記得</h3>
      <p>買顏料、回信、整理素材資料夾。</p>
    </StickyNote>
  ),
} satisfies Meta<typeof StickyNote>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: '記得' })).toBeVisible();
  },
};
