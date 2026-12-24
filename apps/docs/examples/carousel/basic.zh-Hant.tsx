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
  { title: '早市', text: '麵包和花，七點開始' },
  { title: '跳蚤市場', text: '二手書和老相機' },
  { title: '夜市', text: '小吃和音樂，到十一點' },
];

export default function Example() {
  return (
    <Carousel aria-label="市集" style={{ width: 460, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="上一張" />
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
      <CarouselNext aria-label="下一張" />
      <CarouselDots label="第" />
    </Carousel>
  );
}
