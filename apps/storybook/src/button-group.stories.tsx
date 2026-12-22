import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Example from '../../docs/examples/button-group/basic';

const meta = { title: 'Button Group', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group', { name: 'Message' })).toBeVisible();
  },
};
