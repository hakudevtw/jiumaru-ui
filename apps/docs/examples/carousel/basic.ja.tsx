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
  { title: '朝市', text: 'パンと花、朝7時から' },
  { title: 'のみの市', text: '古本と古いカメラ' },
  { title: '夜市', text: '屋台と音楽、夜11時まで' },
];

export default function Example() {
  return (
    <Carousel aria-label="マーケット" style={{ width: 460, maxWidth: '100%' }}>
      <CarouselPrevious aria-label="前のスライド" />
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
      <CarouselNext aria-label="次のスライド" />
      <CarouselDots label="スライド" />
    </Carousel>
  );
}
