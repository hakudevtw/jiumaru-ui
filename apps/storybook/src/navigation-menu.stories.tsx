import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent } from 'storybook/test';
import Example from '../../docs/examples/navigation-menu/basic';

const meta = {
  title: 'Navigation Menu',
  component: Example,
  // Base UI's hidden focus guards, there while a panel is open, are flagged by this rule
  parameters: { a11y: { config: { rules: [{ id: 'aria-hidden-focus', enabled: false }] } } },
} satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Goods' }));
    await expect(await screen.findByRole('link', { name: 'Stickers' })).toBeInTheDocument();
  },
};
