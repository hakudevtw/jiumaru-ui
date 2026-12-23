import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; showClose: boolean; modal: boolean; side: 'left' | 'right' };

const meta = {
  title: 'Dialog',
  args: { rough: 3, showClose: true, modal: true, side: 'right' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    showClose: { control: 'boolean' },
    modal: { control: 'boolean' },
    side: { control: 'inline-radio', options: ['left', 'right'] },
  },
  render: ({ rough, showClose, modal }) => (
    <Dialog modal={modal}>
      <DialogTrigger render={<Button rough={rough} />}>打開</DialogTrigger>
      <DialogContent rough={rough} showClose={showClose}>
        <DialogTitle>編輯便利貼</DialogTitle>
        <DialogDescription>改好之後按 × 關閉。</DialogDescription>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

const openAndClose: Story['play'] = async ({ canvas }) => {
  await userEvent.click(canvas.getByRole('button', { name: '打開' }));
  const dialog = await screen.findByRole('dialog');
  const close = screen.getByRole('button', { name: 'Close' });
  await expect(getComputedStyle(close.firstElementChild!).maskImage).toContain('url(');
  await userEvent.click(close);
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
};

// only the sheet has sides
export const Default: Story = {
  argTypes: { side: { table: { disable: true } } },
  play: openAndClose,
};

export const FromTheSide: Story = {
  render: ({ rough, showClose, modal, side }) => (
    <Sheet modal={modal}>
      <SheetTrigger render={<Button rough={rough} />}>打開</SheetTrigger>
      <SheetContent rough={rough} showClose={showClose} side={side}>
        <DialogTitle>購物車</DialogTitle>
        <DialogDescription>目前是空的。</DialogDescription>
      </SheetContent>
    </Sheet>
  ),
  play: openAndClose,
};

export const HeaderAndFooter: Story = {
  render: ({ rough, side }) => (
    <Sheet>
      <SheetTrigger render={<Button rough={rough} />}>打開</SheetTrigger>
      <SheetContent rough={rough} side={side}>
        <SheetHeader>
          <DialogTitle>訂單</DialogTitle>
        </SheetHeader>
        {Array.from({ length: 40 }, (_, i) => (
          <p key={i}>訂單 {i + 1}</p>
        ))}
        <SheetFooter>
          <Button>儲存</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '打開' }));
    const title = await screen.findByRole('heading', { name: '訂單' });
    const body = title.closest('.sk-sheet__body')!;
    await waitFor(() => expect(screen.getByRole('button', { name: '儲存' })).toBeVisible());
    const top = title.getBoundingClientRect().top;
    body.scrollTop = body.scrollHeight;
    await waitFor(() => expect(body.scrollTop).toBeGreaterThan(0));
    await expect(Math.abs(title.getBoundingClientRect().top - top)).toBeLessThan(2);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  },
};
