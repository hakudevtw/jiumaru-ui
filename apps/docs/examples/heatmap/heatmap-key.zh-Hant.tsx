'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const times = ['早上', '下午', '晚上'];
const days = ['週一', '週二', '週三', '週四', '週五', '週六', '週日'];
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
      aria-label="一週的客人"
      data={visits}
      x="day"
      y="time"
      value="guests"
      color="var(--sk-info)"
      values={false}
      ends={['少', '多']}
    />
  );
}
