import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { MailIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';

const meta = {
  title: 'Button',
  component: Button,
  args: { children: '按鈕', onClick: fn() },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'outline', 'secondary', 'destructive', 'ghost', 'link'],
    },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    children: { control: 'text' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Outline: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Destructive: Story = { args: { variant: 'destructive' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Link: Story = { args: { variant: 'link' } };
export const Small: Story = { args: { size: 'sm' } };
export const Large: Story = { args: { size: 'lg' } };
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
};
const SIZES = ['sm', 'default', 'lg'] as const;

export const Loading: Story = {
  args: { loading: true, children: '送出中…' },
  render: (args) => (
    <div style={{ padding: 24 }}>
      <Button {...args} />
      {SIZES.map((size) => (
        <div key={size} data-testid="pair">
          <Button size={size}>
            <MailIcon /> 儲存
          </Button>
          <Button size={size} loading>
            <MailIcon /> 儲存
          </Button>
        </div>
      ))}
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    // the same width with and without the spinner
    for (const pair of canvas.getAllByTestId('pair')) {
      const [idle, busy] = [...pair.children].map((b) => b.getBoundingClientRect().width);
      await expect(busy).toBeCloseTo(idle, 1);
    }
    const button = canvas.getByRole('button', { name: '送出中…' });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
