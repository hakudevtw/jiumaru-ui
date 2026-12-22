import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import Example from '../../docs/examples/autocomplete/basic';

const meta = { title: 'Autocomplete', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: 'City' }), 'tai');
    const option = await screen.findByRole('option', { name: 'Tainan' });
    // the popup fades in
    await waitFor(() => expect(option).toBeVisible(), { timeout: 5000 });
  },
};
