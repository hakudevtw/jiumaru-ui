import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import {
  Card,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@jiumaru-ui/react';
import type { CSSProperties } from 'react';

type Args = { slides: number; atOnce: number };
const meta = {
  title: 'Carousel',
  argTypes: {
    slides: { control: { type: 'range', min: 1, max: 8 } },
    atOnce: { control: 'inline-radio', options: [1, 2, 3] },
  },
  args: { slides: 4, atOnce: 1 },
  render: ({ slides, atOnce }) => (
    <Carousel aria-label="市集" style={{ width: 420 }}>
      <CarouselPrevious aria-label="上一張" />
      <CarouselContent style={{ '--sk-carousel-size': `${100 / atOnce}%` } as CSSProperties}>
        {Array.from({ length: slides }, (_, i) => (
          <CarouselItem key={i}>
            <Card>第 {i + 1} 張</Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext aria-label="下一張" />
      <CarouselDots label="第" />
    </Carousel>
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

const current = (canvas: { getAllByRole: (role: string) => HTMLElement[] }) =>
  canvas.getAllByRole('button').findIndex((dot) => dot.hasAttribute('aria-current')) - 2;

export const Default: Story = {
  play: async ({ canvas }) => {
    const next = canvas.getByRole('button', { name: '下一張' });
    const back = canvas.getByRole('button', { name: '上一張' });
    await waitFor(() => expect(canvas.getByRole('button', { name: '第 4' })).toBeVisible());
    await expect(back).toHaveAttribute('aria-disabled', 'true');
    // two quick presses move two slides
    await userEvent.click(next);
    await userEvent.click(next);
    await waitFor(() => expect(current(canvas)).toBe(2));
    await userEvent.click(canvas.getByRole('button', { name: '第 4' }));
    await waitFor(() => expect(next).toHaveAttribute('aria-disabled', 'true'));
    await userEvent.click(back);
    await waitFor(() => expect(current(canvas)).toBe(2));
  },
};

export const Several: Story = {
  args: { slides: 5, atOnce: 3 },
  play: async ({ canvas }) => {
    // five slides, three in view: three places to stop
    await waitFor(() => expect(canvas.getAllByRole('button')).toHaveLength(5));
  },
};
