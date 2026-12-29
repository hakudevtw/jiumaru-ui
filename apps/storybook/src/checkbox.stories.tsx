import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Checkbox } from '@jiumaru-ui/react';

const meta = {
  title: 'Checkbox',
  component: Checkbox,
  args: { rough: 3, disabled: false, readOnly: false, required: false, indeterminate: false },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    required: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
  render: (args) => (
    <label style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 16 }}>
      <Checkbox {...args} />
      寄通知給我
    </label>
  ),
} satisfies Meta<typeof Checkbox>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: '寄通知給我' });
    await userEvent.click(canvas.getByText('寄通知給我'));
    await expect(box).toBeChecked();
    await expect(getComputedStyle(box.firstElementChild!, '::after').maskImage).toContain('url(');
  },
};

export const Looks: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 16 }}>
      {([1, 2, 3] as const).map((rough) => (
        <div key={rough} style={{ display: 'flex', gap: 24 }}>
          <Checkbox rough={rough} aria-label="未勾" />
          <Checkbox rough={rough} aria-label="已勾" defaultChecked />
          <Checkbox rough={rough} aria-label="部分" indeterminate />
          <Checkbox rough={rough} aria-label="停用" disabled defaultChecked />
        </div>
      ))}
    </div>
  ),
};
