import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Example from '../../docs/examples/kbd/basic';

const meta = { title: 'Kbd', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('⌘')).toBeVisible();
  },
};
