import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@jiumaru-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  orientation: 'horizontal' | 'vertical';
  activateOnFocus: boolean;
  loopFocus: boolean;
  disabled: boolean;
};

const meta = {
  title: 'Tabs',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    activateOnFocus: { control: 'boolean' },
    loopFocus: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    rough: 3,
    orientation: 'horizontal',
    activateOnFocus: false,
    loopFocus: true,
    disabled: false,
  },
  render: ({ rough, orientation, activateOnFocus, loopFocus, disabled }) => (
    <Tabs
      rough={rough}
      orientation={orientation}
      defaultValue="info"
      style={{ maxWidth: 420, padding: 12 }}
    >
      <TabsList activateOnFocus={activateOnFocus} loopFocus={loopFocus}>
        <TabsTrigger value="info">市集資訊</TabsTrigger>
        <TabsTrigger value="stalls">攤位</TabsTrigger>
        <TabsTrigger value="traffic" disabled={disabled}>
          交通
        </TabsTrigger>
      </TabsList>
      <TabsContent value="info">星期六下午兩點，公園東側入口。</TabsContent>
      <TabsContent value="stalls">共有二十個手作攤位。</TabsContent>
      <TabsContent value="traffic">捷運二號出口步行五分鐘。</TabsContent>
    </Tabs>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const SwitchesPanels: Story = {
  play: async ({ canvas }) => {
    const stalls = canvas.getByRole('tab', { name: '攤位' });
    await userEvent.click(stalls);
    await expect(stalls).toHaveAttribute('aria-selected', 'true');
    // both panels exist while the old one animates out
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('二十個手作攤位'));
    // without the drawing the highlighter would be a solid block
    await expect(getComputedStyle(stalls, '::before').maskImage).toContain('url(');
    // the panel takes the same hand-drawn focus frame as everything else
    await userEvent.tab();
    const panel = canvas.getByRole('tabpanel');
    await expect(panel).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(panel, '::before').maskImage).toContain('360deg'));
  },
};
