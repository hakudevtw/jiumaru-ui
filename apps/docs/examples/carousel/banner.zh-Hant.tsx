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
  { src: '/banner/cool.zh-Hant.svg', alt: '耍帥' },
  { src: '/banner/cute.zh-Hant.svg', alt: '可愛' },
  { src: '/banner/bye.zh-Hant.svg', alt: '下班' },
];

export default function Example() {
  return (
    <Carousel aria-label="啾丸" style={{ width: 640, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="上一張" />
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
      <CarouselNext aria-label="下一張" />
      <CarouselDots label="第" />
    </Carousel>
  );
}
