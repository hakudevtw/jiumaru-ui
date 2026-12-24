import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { Button, Toaster, ToastProvider, useToast, type ToastPosition } from '@jiumaru-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  position: ToastPosition;
  expand: boolean;
  rich: boolean;
  type: 'none' | 'success' | 'error' | 'warning' | 'info';
  timeout: number;
  limit: number;
};

function Trigger({ type }: Pick<Args, 'type'>) {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.add({
          type: type === 'none' ? undefined : type,
          title: '已儲存',
          description: '便利貼放好了。',
        })
      }
    >
      顯示通知
    </Button>
  );
}

const meta = {
  title: 'Toast',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    position: {
      control: 'select',
      options: [
        'top-left',
        'top-center',
        'top-right',
        'bottom-left',
        'bottom-center',
        'bottom-right',
      ],
    },
    expand: { control: 'boolean' },
    rich: { control: 'boolean' },
    type: { control: 'inline-radio', options: ['none', 'success', 'error', 'warning', 'info'] },
    timeout: { control: 'number' },
    limit: { control: 'number' },
  },
  args: {
    rough: 3,
    position: 'top-center',
    expand: false,
    rich: false,
    type: 'success',
    timeout: 5000,
    limit: 3,
  },
  render: ({ rough, position, expand, rich, type, timeout, limit }) => (
    <ToastProvider timeout={timeout} limit={limit}>
      <div style={{ paddingTop: 200 }}>
        <Trigger type={type} />
      </div>
      <Toaster rough={rough} position={position} expand={expand} rich={rich} />
    </ToastProvider>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const ShowsAndExpires: Story = {
  args: { rich: true, timeout: 800 },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '顯示通知' }));
    const title = await screen.findByText('已儲存', { selector: 'h2' });
    const toast = title.closest<HTMLElement>('.sk-toast')!;
    await expect(toast).toHaveAttribute('data-type', 'success');
    await expect(getComputedStyle(toast, '::after').maskImage).toContain('url(');
    // the frame takes the type's color, the words stay black
    await expect(getComputedStyle(toast, '::after').backgroundColor).toBe(
      'oklch(0.6492 0.0958 160.3)',
    );
    await expect(getComputedStyle(title).color).toBe('oklch(0.1776 0 0)');
    await userEvent.unhover(toast);
    await waitFor(
      () => expect(screen.queryByText('便利貼放好了。', { selector: 'p' })).toBeNull(),
      {
        timeout: 4000,
      },
    );
  },
};

export const StacksAtBottomRight: Story = {
  args: { position: 'bottom-right', timeout: 0 },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: '顯示通知' });
    await userEvent.click(button);
    await userEvent.click(button);
    const toasts = () => [...document.querySelectorAll<HTMLElement>('.sk-toast')];
    await waitFor(() => expect(toasts()).toHaveLength(2));
    const [front, back] = toasts();
    const gap = () => front.getBoundingClientRect().top - back.getBoundingClientRect().top;
    // stacked: the older one only peeks out above the newest
    await waitFor(() => expect(Math.round(gap())).toBe(14));
    await expect(front.getBoundingClientRect().right).toBeGreaterThan(window.innerWidth - 40);
    await userEvent.hover(front);
    await waitFor(() => expect(gap()).toBeGreaterThan(front.offsetHeight));
  },
};

function ActionTrigger() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.add({ title: '已刪除', actionProps: { children: '復原', onClick: () => {} } })
      }
    >
      刪除
    </Button>
  );
}

export const WithActionAndClose: Story = {
  render: () => (
    <ToastProvider timeout={0}>
      <div style={{ paddingTop: 200 }}>
        <ActionTrigger />
      </div>
      <Toaster closeButton />
    </ToastProvider>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '刪除' }));
    await expect(await screen.findByRole('button', { name: '復原' })).toBeInTheDocument();
    // hidden from screen readers until the stack is expanded
    await userEvent.click(await screen.findByLabelText('Close'));
    await waitFor(() => expect(screen.queryByText('已刪除', { selector: 'h2' })).toBeNull());
  },
};
