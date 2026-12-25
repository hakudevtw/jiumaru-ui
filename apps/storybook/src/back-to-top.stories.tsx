import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import Example from '../../docs/examples/back-to-top/basic';

const meta = { title: 'Back to Top', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas, canvasElement }) => {
    const list = canvasElement.querySelector<HTMLElement>('div[style*="overflow"]')!;
    // hidden at the top, so there is no button to find
    await expect(canvas.queryByRole('button')).toBeNull();
    list.scrollTop = 400;
    const button = await canvas.findByRole('button', { name: 'Back to top' });
    await waitFor(() => expect(button).toBeVisible());
    await userEvent.click(button);
    await waitFor(() => expect(list.scrollTop).toBe(0));
    await waitFor(() => expect(canvas.queryByRole('button')).toBeNull());
    await expect(list).toHaveFocus();
  },
};
