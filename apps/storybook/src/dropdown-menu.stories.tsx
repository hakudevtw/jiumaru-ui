import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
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
} from '@jiumaru-ui/react';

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

export const Choices: Story = {
  render: () => (
    <div style={{ padding: '40px 200px 260px' }}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>顯示</DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuCheckboxItem defaultChecked>價格</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>庫存</DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup defaultValue="new">
            <DropdownMenuRadioItem value="new">最新</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="cheap">最便宜</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '顯示' }));
    const stock = await screen.findByRole('menuitemcheckbox', { name: '庫存' });
    await userEvent.click(stock);
    await expect(stock).toHaveAttribute('aria-checked', 'true');
    const cheap = screen.getByRole('menuitemradio', { name: '最便宜' });
    await userEvent.click(cheap);
    await expect(cheap).toHaveAttribute('aria-checked', 'true');
    // without the drawing the tick would be a solid block
    await expect(getComputedStyle(cheap.querySelector('.sk-menu__tick')!).maskImage).toContain(
      'url(',
    );
  },
};

export const Long: Story = {
  render: () => (
    <div style={{ padding: '40px 200px 260px' }}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>攤位</DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {Array.from({ length: 40 }, (_, i) => (
            <DropdownMenuItem key={i}>攤位 {i + 1}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '攤位' }));
    const menu = await screen.findByRole('menu');
    const list = menu.querySelector('.sk-menu__list')!;
    await waitFor(() => expect(list.scrollHeight).toBeGreaterThan(list.clientHeight));
    await expect(menu.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
  },
};
