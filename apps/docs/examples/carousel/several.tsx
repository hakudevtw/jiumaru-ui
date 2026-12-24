'use client';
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

export default function Example() {
  return (
    <Carousel aria-label="Numbers" style={{ width: 520, maxWidth: '100%' }}>
      <CarouselPrevious />
      {/* three in view, and one on a phone */}
      <CarouselContent style={{ '--sk-carousel-size': '33.333%' } as CSSProperties}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <CarouselItem key={n}>
            <Card style={{ textAlign: 'center', fontSize: 24 }}>{n}</Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}
