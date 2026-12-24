import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';
import { CalendarIcon, InboxIcon } from '@jiumaru-ui/icons';
import {
  Sidebar,
  SidebarGroup,
  SidebarInset,
  SidebarItem,
  SidebarProvider,
  SidebarTitle,
  SidebarTrigger,
} from '@jiumaru-ui/react';

type Args = { collapsed: 'icons' | 'none' };
const meta = {
  title: 'Sidebar',
  argTypes: { collapsed: { control: 'inline-radio', options: ['icons', 'none'] } },
  args: { collapsed: 'icons' },
  render: ({ collapsed }) => (
    <SidebarProvider style={{ '--sk-sidebar-height': '320px' } as CSSProperties}>
      <Sidebar
        collapsed={collapsed}
        label="主選單"
        header={
          <>
            <SidebarTitle>週末市集</SidebarTitle>
            <SidebarTrigger aria-label="開關側邊欄" />
          </>
        }
      >
        <SidebarGroup label="工作">
          <SidebarItem href="#inbox" icon={<InboxIcon />} isActive>
            收件匣
          </SidebarItem>
          <SidebarItem href="#calendar" icon={<CalendarIcon />}>
            行事曆
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger spare aria-label="開關側邊欄" />
      </SidebarInset>
    </SidebarProvider>
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

const shut = async (canvas: any, width: number) => {
  const trigger = canvas.getByRole('button', { name: '開關側邊欄' });
  const side = canvas.getByRole('complementary', { name: '主選單' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await userEvent.click(trigger);
  await waitFor(() => expect(side.getBoundingClientRect().width).toBe(width));
  return side as HTMLElement;
};

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: '收件匣' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    const side = await shut(canvas, 58);
    // still named, and the icon is inside what is left
    const link = canvas.getByRole('link', { name: '行事曆' });
    const icon = link.querySelector('svg')!.getBoundingClientRect();
    await expect(icon.right).toBeLessThan(side.getBoundingClientRect().right);
  },
};

export const Hidden: Story = {
  args: { collapsed: 'none' },
  play: async ({ canvas }) => {
    const side = await shut(canvas, 0);
    await expect(side).toHaveAttribute('inert');
    // the button in the header went with it; the one on the page takes over, and the focus
    const spare = canvas.getAllByRole('button', { name: '開關側邊欄' }).at(-1)!;
    await expect(side).not.toContainElement(spare);
    await expect(spare).toHaveFocus();
    await userEvent.click(spare);
    await waitFor(() =>
      expect(side).toContainElement(canvas.getByRole('button', { name: '開關側邊欄' })),
    );
  },
};
