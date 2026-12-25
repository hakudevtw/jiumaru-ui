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
  { src: '/banner/cool.ko.svg', alt: '최강' },
  { src: '/banner/cute.ko.svg', alt: '귀욤' },
  { src: '/banner/bye.ko.svg', alt: '퇴근' },
];

export default function Example() {
  return (
    <Carousel aria-label="쮸마루" style={{ width: 640, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="이전 슬라이드" />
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
      <CarouselNext aria-label="다음 슬라이드" />
      <CarouselDots label="슬라이드" />
    </Carousel>
  );
}
