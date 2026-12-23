import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  type HoverCardContentProps,
} from '@jiumaru-ui/react';

type Args = HoverCardContentProps & { delay: number; closeDelay: number };

const meta = {
  title: 'Hover Card',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    sideOffset: { control: 'number' },
    alignOffset: { control: 'number' },
    collisionPadding: { control: 'number' },
    delay: { control: 'number' },
    closeDelay: { control: 'number' },
  },
  args: { side: 'bottom', align: 'center', sideOffset: 8, delay: 300, closeDelay: 300 },
  render: ({ delay, closeDelay, ...args }) => (
    <div style={{ padding: '160px' }}>
      <HoverCard>
        <HoverCardTrigger href="#ming" delay={delay} closeDelay={closeDelay}>
          小明
        </HoverCardTrigger>
        <HoverCardContent {...args}>週末在公園擺攤。</HoverCardContent>
      </HoverCard>
    </div>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OpensOnHover: Story = {
  args: { delay: 0, side: 'top' },
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('link', { name: '小明' }));
    await waitFor(async () => {
      const card = screen.getByText('週末在公園擺攤。');
      await expect(card).toBeVisible();
      await expect(card).toHaveAttribute('data-side', 'top');
    });
  },
};
