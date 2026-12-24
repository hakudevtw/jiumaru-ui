import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import { InboxIcon, SettingsIcon, UserIcon } from '@jiumaru-ui/icons';
import { Button, Card, Command, CommandDialog, type CommandItem } from '@jiumaru-ui/react';

const groups = [
  { label: '前往', items: [{ value: 'inbox', label: '收件匣', icon: <InboxIcon /> }] },
  {
    label: '帳號',
    items: [
      { value: 'profile', label: '個人資料', icon: <UserIcon />, keywords: ['profile'] },
      { value: 'settings', label: '設定', icon: <SettingsIcon />, shortcut: '⌘,' },
    ],
  },
];

type Args = { rough: 1 | 2 | 3; onSelect: (item: CommandItem) => void };
const meta = {
  title: 'Command',
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  args: { rough: 3, onSelect: fn() },
  render: (args) => (
    <Card rough={args.rough} style={{ maxWidth: 420 }}>
      <Command {...args} groups={groups} placeholder="搜尋指令" emptyText="沒有符合的結果" />
    </Card>
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('combobox', { name: '搜尋指令' });
    await expect(canvas.getAllByRole('option')).toHaveLength(3);
    // found by a word that is not shown
    await userEvent.type(box, 'prof');
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1));
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'profile' }));
    await expect(box).toHaveValue('prof');
    await userEvent.type(box, 'zzz');
    await expect(await canvas.findByText('沒有符合的結果')).toBeVisible();
  },
};

function Window({ onSelect, rough }: Args) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打開</Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        groups={groups}
        label="指令"
        placeholder="搜尋指令"
        rough={rough}
        onSelect={onSelect}
      />
    </>
  );
}
export const InDialog: Story = {
  render: (args) => <Window {...args} />,
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '打開' }));
    await screen.findByRole('dialog', { name: '指令' });
    await waitFor(() => expect(screen.getByRole('combobox')).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
};
