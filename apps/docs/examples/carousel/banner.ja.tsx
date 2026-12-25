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
  { src: '/banner/cool.ja.svg', alt: '最高' },
  { src: '/banner/cute.ja.svg', alt: 'かわいい' },
  { src: '/banner/bye.ja.svg', alt: '退勤' },
];

export default function Example() {
  return (
    <Carousel aria-label="じゅまる" style={{ width: 640, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="前のスライド" />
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
      <CarouselNext aria-label="次のスライド" />
      <CarouselDots label="スライド" />
    </Carousel>
  );
}
