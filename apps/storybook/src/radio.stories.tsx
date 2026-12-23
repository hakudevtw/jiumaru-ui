import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Radio, RadioGroup } from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; disabled: boolean; readOnly: boolean };

const meta = {
  title: 'Radio',
  args: { rough: 3, disabled: false, readOnly: false },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  render: (args) => (
    <RadioGroup {...args} aria-label="取貨方式" defaultValue="store" style={{ padding: 16 }}>
      {[
        ['store', '門市取貨'],
        ['home', '宅配到府'],
      ].map(([value, label]) => (
        <label key={value} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Radio value={value} />
          {label}
        </label>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('宅配到府'));
    await expect(canvas.getByRole('radio', { name: '宅配到府' })).toBeChecked();
    await expect(canvas.getByRole('radio', { name: '門市取貨' })).not.toBeChecked();
  },
};
