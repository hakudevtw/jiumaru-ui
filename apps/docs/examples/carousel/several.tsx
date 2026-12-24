'use client';
import {
  Card,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Carousel aria-label="Numbers" style={{ width: 520, maxWidth: '100%' }}>
      <CarouselPrevious />
      <CarouselContent>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <CarouselItem key={n} style={{ flexBasis: 'calc((100% - 32px) / 3)' }}>
            <Card style={{ textAlign: 'center', fontSize: 24 }}>{n}</Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext />
    </Carousel>
  );
}
