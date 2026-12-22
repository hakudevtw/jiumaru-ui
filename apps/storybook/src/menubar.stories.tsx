import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent } from 'storybook/test';
import Example from '../../docs/examples/menubar/basic';

const meta = { title: 'Menubar', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('menuitem', { name: 'File' }));
    await expect(await screen.findByRole('menuitem', { name: 'Duplicate' })).toBeInTheDocument();
  },
};
