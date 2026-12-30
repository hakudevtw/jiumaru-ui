'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const times = ['아침', '오후', '저녁'];
const days = ['월', '화', '수', '목', '금', '토', '일'];
const counts = [
  [4, 6, 5, 8, 12, 18, 16],
  [10, 9, 12, 11, 20, 24, 22],
  [3, 5, 4, 7, 15, 21, 9],
];
const visits = times.flatMap((time, i) =>
  days.map((day, j) => ({ time, day, guests: counts[i][j] })),
);

export default function Example() {
  return (
    <Heatmap
      aria-label="일주일 손님"
      data={visits}
      x="day"
      y="time"
      value="guests"
      color="var(--sk-info)"
      values={false}
      ends={['적음', '많음']}
    />
  );
}
