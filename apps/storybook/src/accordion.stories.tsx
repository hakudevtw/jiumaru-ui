import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; multiple: boolean; disabled: boolean; loopFocus: boolean };

const meta = {
  title: 'Accordion',
  args: { rough: 3, multiple: false, disabled: false, loopFocus: true },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    loopFocus: { control: 'boolean' },
  },
  render: (args) => (
    <Accordion {...args} style={{ maxWidth: 360, padding: 12 }}>
      <AccordionItem value="ship">
        <AccordionTrigger>多久會寄出？</AccordionTrigger>
        <AccordionContent>下單後三天內寄出。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="return">
        <AccordionTrigger>可以退貨嗎？</AccordionTrigger>
        <AccordionContent>收到七天內都可以。</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: '多久會寄出？' });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText('下單後三天內寄出。')).toBeVisible());
  },
};
