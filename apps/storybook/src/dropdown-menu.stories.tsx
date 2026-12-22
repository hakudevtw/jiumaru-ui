import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  type DropdownMenuContentProps,
} from '@tegaki-ui/react';

type Args = DropdownMenuContentProps & {
  modal: boolean;
  loopFocus: boolean;
  disabled: boolean;
  highlightItemOnHover: boolean;
  openOnHover: boolean;
  onSelect: () => void;
};

const meta = {
  title: 'Dropdown Menu',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    sideOffset: { control: 'number' },
    alignOffset: { control: 'number' },
    collisionPadding: { control: 'number' },
    collisionAvoidance: { control: 'object' },
    sticky: { control: 'boolean' },
    positionMethod: { control: 'inline-radio', options: ['absolute', 'fixed'] },
    modal: { control: 'boolean' },
    loopFocus: { control: 'boolean' },
    disabled: { control: 'boolean' },
    highlightItemOnHover: { control: 'boolean' },
    openOnHover: { control: 'boolean' },
  },
  args: {
    side: 'bottom',
    align: 'start',
    modal: true,
    loopFocus: true,
    disabled: false,
    highlightItemOnHover: true,
    openOnHover: false,
    onSelect: fn(),
  },
  render: ({
    modal,
    loopFocus,
    disabled,
    highlightItemOnHover,
    openOnHover,
    onSelect,
    ...args
  }) => (
    <div style={{ padding: '40px 200px 260px' }}>
      <DropdownMenu {...{ modal, loopFocus, disabled, highlightItemOnHover }}>
        <DropdownMenuTrigger openOnHover={openOnHover} render={<Button />}>
          選單
        </DropdownMenuTrigger>
        <DropdownMenuContent {...args}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>檔案</DropdownMenuLabel>
            <DropdownMenuItem onClick={onSelect}>重新命名</DropdownMenuItem>
            <DropdownMenuItem disabled>移動</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>分享</DropdownMenuSubTrigger>
              <DropdownMenuContent side="right" align="start" rough={args.rough}>
                <DropdownMenuItem>複製連結</DropdownMenuItem>
                <DropdownMenuLinkItem href="#mail">寄信</DropdownMenuLinkItem>
              </DropdownMenuContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">刪除</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Keyboard: Story = {
  play: async ({ canvas, args }) => {
    canvas.getByRole('button', { name: '選單' }).focus();
    await userEvent.keyboard('{Enter}');
    const rename = await screen.findByRole('menuitem', { name: '重新命名' });
    await waitFor(() => expect(rename).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(args.onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  },
};

export const Submenu: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '選單' }));
    const share = await screen.findByRole('menuitem', { name: '分享' });
    share.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: '複製連結' })).toBeVisible());
  },
};
