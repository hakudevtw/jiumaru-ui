import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Toggle, ToggleGroup } from '@jiumaru-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  size: 'sm' | 'default' | 'lg';
  multiple: boolean;
  disabled: boolean;
  orientation: 'horizontal' | 'vertical';
  loopFocus: boolean;
};

const meta = {
  title: 'Toggle',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    loopFocus: { control: 'boolean' },
  },
  args: {
    rough: 3,
    size: 'default',
    multiple: false,
    disabled: false,
    orientation: 'horizontal',
    loopFocus: true,
  },
  render: ({ rough, size, ...group }) => (
    <ToggleGroup aria-label="對齊" {...group}>
      {['靠左', '置中', '靠右'].map((label) => (
        <Toggle key={label} value={label} rough={rough} size={size}>
          {label}
        </Toggle>
      ))}
    </ToggleGroup>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OneAtATime: Story = {
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: '靠左' });
    const center = canvas.getByRole('button', { name: '置中' });
    await userEvent.click(left);
    await expect(left).toHaveAttribute('aria-pressed', 'true');
    await expect(left).toHaveClass('sk-btn--secondary');
    await userEvent.click(center);
    await expect(left).toHaveAttribute('aria-pressed', 'false');
    await expect(center).toHaveAttribute('aria-pressed', 'true');
  },
};
