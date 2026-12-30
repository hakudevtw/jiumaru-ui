'use client';
import { Heatmap } from '@jiumaru-ui/chart';

const times = ['朝', '昼', '夜'];
const days = ['月', '火', '水', '木', '金', '土', '日'];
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
      aria-label="1 週間の来客"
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
