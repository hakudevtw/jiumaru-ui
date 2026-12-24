import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@jiumaru-ui/react';

type Args = { orientation: 'horizontal' | 'vertical'; withHandle: boolean };
const meta = {
  title: 'Resizable',
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
  args: { orientation: 'horizontal', withHandle: true },
  render: ({ orientation, withHandle }) => (
    <ResizablePanelGroup orientation={orientation} style={{ width: 480, height: 220 }}>
      <ResizablePanel defaultSize="40%" minSize="20%">
        章節
      </ResizablePanel>
      <ResizableHandle aria-label="調整大小" withHandle={withHandle} />
      <ResizablePanel minSize="20%">內容</ResizablePanel>
    </ResizablePanelGroup>
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('separator', { name: '調整大小' });
    const at = () => Number(handle.getAttribute('aria-valuenow'));
    await waitFor(() => expect(at()).toBe(40));
    await userEvent.tab();
    await expect(handle).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(at()).toBeGreaterThan(40));
  },
};

export const Vertical: Story = { args: { orientation: 'vertical' } };
