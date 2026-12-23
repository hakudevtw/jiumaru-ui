import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  Field,
  FieldLabel,
} from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; disabled: boolean; placeholder: string; emptyText: string };

const fruits = ['蘋果', '香蕉', '葡萄', '芒果', '鳳梨'];

const meta = {
  title: 'Combobox',
  args: { rough: 3, disabled: false, placeholder: '搜尋水果', emptyText: '沒有符合的項目' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    emptyText: { control: 'text' },
  },
  render: ({ rough, disabled, placeholder, emptyText }) => (
    <Field style={{ maxWidth: 280, padding: 16 }} disabled={disabled}>
      <FieldLabel>水果</FieldLabel>
      <Combobox items={fruits}>
        <ComboboxInput rough={rough} placeholder={placeholder} />
        <ComboboxContent rough={rough} emptyText={emptyText}>
          {(fruit: string) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Filters: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('combobox', { name: '水果' });
    await userEvent.type(input, '蕉');
    const banana = await screen.findByRole('option', { name: '香蕉' });
    await expect(screen.queryByRole('option', { name: '蘋果' })).toBeNull();
    await userEvent.click(banana);
    await waitFor(() => expect(input).toHaveValue('香蕉'));
    await userEvent.clear(input);
    await userEvent.type(input, 'zzz');
    await waitFor(() => expect(screen.getByText('沒有符合的項目')).toBeVisible());
  },
};

export const WithoutArrow: Story = {
  render: () => (
    <Combobox items={fruits}>
      <ComboboxInput aria-label="搜尋" showTrigger={false} />
      <ComboboxContent>
        {(fruit: string) => (
          <ComboboxItem key={fruit} value={fruit}>
            {fruit}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).toBeNull();
    await userEvent.click(canvas.getByRole('combobox', { name: '搜尋' }));
    // it fades in
    await waitFor(() => expect(screen.getByRole('option', { name: '香蕉' })).toBeVisible());
  },
};
