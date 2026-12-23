import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, screen, waitFor } from 'storybook/test';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; disabled: boolean };

const meta = {
  title: 'Context Menu',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
  },
  args: { rough: 3, disabled: false },
  render: ({ rough, disabled }) => (
    <ContextMenu disabled={disabled}>
      <ContextMenuTrigger style={{ padding: 40, border: '1px dashed', width: 200 }}>
        在這裡按右鍵
      </ContextMenuTrigger>
      <ContextMenuContent rough={rough}>
        <DropdownMenuItem>重新命名</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">刪除</DropdownMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OpensOnRightClick: Story = {
  play: async ({ canvas }) => {
    await fireEvent.contextMenu(canvas.getByText('在這裡按右鍵'));
    await waitFor(() => expect(screen.getByRole('menuitem', { name: '重新命名' })).toBeVisible());
  },
};
