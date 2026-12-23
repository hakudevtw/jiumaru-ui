import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Card, CardDescription, CardTitle, Tape } from '@jiumaru-ui/react';

const meta = {
  title: 'Tape',
  component: Tape,
  argTypes: {
    variant: { control: 'inline-radio', options: [1, 2, 3] },
    position: {
      control: 'select',
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'top'],
    },
  },
  render: (args) => (
    <Card style={{ maxWidth: 340, margin: 32 }}>
      <Tape {...args} />
      <CardTitle>週末市集</CardTitle>
      <CardDescription>星期六下午兩點，公園東側入口。</CardDescription>
    </Card>
  ),
} satisfies Meta<typeof Tape>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const tape = canvasElement.querySelector('.sk-tape')!;
    await expect(tape).toHaveAttribute('aria-hidden', 'true');
    await expect(getComputedStyle(tape).pointerEvents).toBe('none');
  },
};

/** The two black tapes swap their colours under `.dark`; the white one never changes. */
export const OnDark: Story = {
  render: () => (
    <div
      className="dark"
      style={{ display: 'flex', gap: 32, padding: 32, background: 'var(--sk-bg)' }}
    >
      {([1, 2, 3] as const).map((variant) => (
        <span key={variant} style={{ position: 'relative', width: 90, height: 50 }}>
          <Tape variant={variant} position="top" />
        </span>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [white, dotted, black] = canvasElement.querySelectorAll('.sk-tape');
    await expect(getComputedStyle(white!, '::after').backgroundColor).toBe('rgb(17, 17, 17)');
    await expect(getComputedStyle(dotted!, '::after').backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(getComputedStyle(black!, '::after').backgroundColor).toBe('rgb(255, 255, 255)');
  },
};
