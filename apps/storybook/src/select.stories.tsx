import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { Label, Select, SelectContent, SelectItem, SelectTrigger } from '@jiumaru-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  disabled: boolean;
  placeholder: string;
  side: 'top' | 'bottom';
  align: 'start' | 'center' | 'end';
};

const fruits = [
  { value: 'apple', label: '蘋果' },
  { value: 'banana', label: '香蕉' },
  { value: 'grape', label: '葡萄' },
];

const meta = {
  title: 'Select',
  args: { rough: 3, disabled: false, placeholder: '選一種水果', side: 'bottom', align: 'start' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    side: { control: 'inline-radio', options: ['top', 'bottom'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
  },
  render: ({ rough, disabled, placeholder, side, align }) => (
    <div style={{ maxWidth: 240, padding: 16 }}>
      <Label id="fruit">水果</Label>
      <Select items={fruits} disabled={disabled}>
        <SelectTrigger rough={rough} placeholder={placeholder} aria-labelledby="fruit" />
        <SelectContent rough={rough} side={side} align={align}>
          {fruits.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('option', { name: '香蕉' }));
    await waitFor(() => expect(trigger).toHaveTextContent('香蕉'));
  },
};
