import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { DataTable } from '@jiumaru-ui/react';

const rows = [
  { id: 'a', name: '明信片', price: 20 },
  { id: 'b', name: '貼紙', price: 100 },
  { id: 'c', name: '二手書', price: 9 },
  { id: 'd', name: '帆布袋', price: 300 },
];

type Args = { rough: 1 | 2 | 3; searchable: boolean; selectable: boolean; pageSize: number };
const meta = {
  title: 'DataTable',
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  args: { rough: 3, searchable: true, selectable: true, pageSize: 3 },
  render: (args) => (
    <DataTable
      {...args}
      data={rows}
      rowKey={(row) => row.id}
      columns={[
        { key: 'name', header: '商品' },
        { key: 'price', header: '價格', sortable: true, align: 'end' },
      ]}
      labels={{
        search: '搜尋',
        empty: '沒有符合的結果',
        selectAll: '全選',
        selectRow: '選取',
        previous: '上一頁',
        next: '下一頁',
        range: (from, to, total) => `${from}–${to}／共 ${total}`,
        selected: (count) => `已選 ${count} 筆`,
      }}
    />
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const prices = () =>
      canvas
        .getAllByRole('row')
        .slice(1)
        .map((row) => row.lastElementChild!.textContent);
    await expect(prices()).toEqual(['20', '100', '9']);
    const sort = canvas.getByRole('button', { name: '價格' });
    await userEvent.click(sort);
    // by number, not by letter, and across the pages
    await expect(prices()).toEqual(['9', '20', '100']);
    await expect(sort.closest('th')).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(sort);
    await expect(prices()).toEqual(['300', '100', '20']);
    await userEvent.click(canvas.getByRole('button', { name: '下一頁' }));
    await expect(prices()).toEqual(['9']);
    await userEvent.click(sort);
    await expect(prices()).toEqual(['20', '100', '9']);

    const all = canvas.getByRole('checkbox', { name: '全選' });
    await userEvent.click(canvas.getByRole('checkbox', { name: '選取 貼紙' }));
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    await expect(canvas.getByRole('status')).toHaveTextContent('已選 1 筆');
    await userEvent.click(all);
    await expect(canvas.getByRole('status')).toHaveTextContent('已選 4 筆');

    await userEvent.type(canvas.getByRole('searchbox'), '帆布');
    await expect(prices()).toEqual(['300']);
    await userEvent.type(canvas.getByRole('searchbox'), '？');
    await expect(canvas.getByText('沒有符合的結果')).toBeVisible();
  },
};
