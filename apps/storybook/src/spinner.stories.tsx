import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Example from '../../docs/examples/spinner/basic';

const meta = { title: 'Spinner', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    const [spinner] = canvas.getAllByRole('status');
    await expect(getComputedStyle(spinner).maskImage).toContain('url(');
  },
};
