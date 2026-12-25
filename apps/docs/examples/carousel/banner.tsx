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

const banners = [
  { src: '/banner/cool.en.svg', alt: 'Cool' },
  { src: '/banner/cute.en.svg', alt: 'Cute' },
  { src: '/banner/bye.en.svg', alt: 'Bye bye' },
];

export default function Example() {
  return (
    <Carousel aria-label="Jiumaru" style={{ width: 640, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="Previous slide" />
      <CarouselContent>
        {banners.map(({ src, alt }) => (
          <CarouselItem key={src}>
            <Card style={{ padding: 14 }}>
              <img
                src={src}
                alt={alt}
                width={1200}
                height={500}
                style={{ display: 'block', width: '100%', height: 'auto' }}
              />
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext aria-label="Next slide" />
      <CarouselDots label="Slide" />
    </Carousel>
  );
}
