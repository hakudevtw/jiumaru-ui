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
  { title: '아침 시장', text: '빵과 꽃, 일곱 시부터' },
  { title: '벼룩시장', text: '헌책과 오래된 카메라' },
  { title: '야시장', text: '먹거리와 음악, 열한 시까지' },
];

export default function Example() {
  return (
    <Carousel aria-label="장터" style={{ width: 460, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="이전 슬라이드" />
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
      <CarouselNext aria-label="다음 슬라이드" />
      <CarouselDots label="슬라이드" />
    </Carousel>
  );
}
