import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Switch } from '@jiumaru-ui/react';

const meta = {
  title: 'Switch',
  component: Switch,
  args: { rough: 3, disabled: false, readOnly: false, required: false },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  render: (args) => (
    <label style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 16 }}>
      <Switch {...args} />
      深色模式
    </label>
  ),
} satisfies Meta<typeof Switch>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const control = canvas.getByRole('switch', { name: '深色模式' });
    await userEvent.click(control);
    await expect(control).toBeChecked();
    await expect(getComputedStyle(control.firstElementChild!).maskImage).toContain('url(');
  },
};

export const Looks: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 16 }}>
      {([1, 2, 3] as const).map((rough) => (
        <div key={rough} style={{ display: 'flex', gap: 24 }}>
          <Switch rough={rough} aria-label="關" />
          <Switch rough={rough} aria-label="開" defaultChecked />
          <Switch rough={rough} aria-label="停用" disabled />
        </div>
      ))}
    </div>
  ),
};
