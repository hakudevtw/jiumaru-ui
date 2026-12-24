'use client';
import {
  Card,
  CardDescription,
  CardTitle,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@jiumaru-ui/react';

const days = [
  { title: 'Morning market', text: 'Bread and flowers, from seven' },
  { title: 'Flea market', text: 'Used books and old cameras' },
  { title: 'Night market', text: 'Snacks and music until eleven' },
];

export default function Example() {
  return (
    <Carousel aria-label="Markets" style={{ width: 460, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="Previous slide" />
      <CarouselContent>
        {days.map(({ title, text }) => (
          <CarouselItem key={title}>
            <Card>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext aria-label="Next slide" />
      <CarouselDots label="Slide" />
    </Carousel>
  );
}
