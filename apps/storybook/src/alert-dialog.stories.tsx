import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; title: string; description: string };

const meta = {
  title: 'Alert Dialog',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    title: { control: 'text' },
    description: { control: 'text' },
  },
  args: { rough: 3, title: '刪除這張便利貼？', description: '刪掉之後就找不回來了。' },
  render: ({ rough, title, description }) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button rough={rough} />}>刪除</AlertDialogTrigger>
      <AlertDialogContent rough={rough}>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{description}</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button rough={rough} />}>取消</AlertDialogClose>
          <AlertDialogClose render={<Button rough={rough} variant="destructive" />}>
            確定
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OpensAndCancels: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '刪除' }));
    const dialog = await screen.findByRole('alertdialog', { name: '刪除這張便利貼？' });
    await waitFor(() => expect(dialog).toBeVisible());
    // the dialog's own drawing has to win over the card's
    await expect(getComputedStyle(dialog).getPropertyValue('--a-tl')).toBe(
      getComputedStyle(dialog).getPropertyValue('--sk-dialog-11-tl'),
    );
    await userEvent.click(screen.getByRole('button', { name: '取消' }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  },
};
