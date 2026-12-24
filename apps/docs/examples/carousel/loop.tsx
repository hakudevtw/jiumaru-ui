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

export default function Example() {
  return (
    <Carousel aria-label="Numbers" opts={{ loop: true }} style={{ width: 420, maxWidth: '100%' }}>
      <CarouselPrevious />
      <CarouselContent>
        {[1, 2, 3, 4].map((n) => (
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
